/* global BigInt, BigInt64Array, globalThis */
import { pipeline, Tensor } from '@huggingface/transformers';

const MODEL_ID = 'onnx-community/whisper-base';
const workerScope = globalThis;
let transcriberPromise;

async function detectLanguage(transcriber, audio) {
  const languageTokenIds = transcriber.model.generation_config.lang_to_id;
  const decoderStartTokenId =
    transcriber.model.generation_config.decoder_start_token_id;
  if (!languageTokenIds || decoderStartTokenId === undefined) {
    throw new Error('The loaded Whisper model does not provide language detection.');
  }

  const languageIds = new Set(Object.values(languageTokenIds));
  const { input_features: inputFeatures } = await transcriber.processor(audio);

  // Transformers.js 4.4 defaults to English when Whisper's language is omitted.
  // Predict only among Whisper's language tokens to retain automatic detection.
  const languageOnlyProcessor = (inputIds, logits) => {
    for (let batchIndex = 0; batchIndex < inputIds.length; batchIndex += 1) {
      const scores = logits[batchIndex].data;
      for (let tokenId = 0; tokenId < scores.length; tokenId += 1) {
        if (!languageIds.has(tokenId)) {
          scores[tokenId] = -Infinity;
        }
      }
    }
    return logits;
  };

  const prediction = await transcriber.model.generate({
    inputs: inputFeatures,
    decoder_input_ids: new Tensor(
      'int64',
      new BigInt64Array([BigInt(decoderStartTokenId)]),
      [1, 1],
    ),
    logits_processor: [languageOnlyProcessor],
    max_new_tokens: 1,
  });
  const predictedTokens = prediction[0].tolist();
  const predictedTokenId = Number(predictedTokens[predictedTokens.length - 1]);
  const languageToken = Object.keys(languageTokenIds).find(
    token => languageTokenIds[token] === predictedTokenId,
  );

  if (!languageToken) {
    throw new Error('Whisper could not detect the spoken language.');
  }

  return languageToken.slice(2, -2);
}

workerScope.addEventListener('message', async ({ data }) => {
  if (data.type !== 'transcribe') {
    return;
  }

  try {
    workerScope.postMessage({ type: 'model-loading' });
    transcriberPromise ??= pipeline(
      'automatic-speech-recognition',
      MODEL_ID,
      {
        device: 'wasm',
        dtype: 'q8',
        progress_callback: progress => {
          if (progress.status === 'progress_total') {
            workerScope.postMessage({
              type: 'download-progress',
              progress: progress.progress,
            });
          }
        },
      },
    );

    const transcriber = await transcriberPromise;
    const language = await detectLanguage(transcriber, data.audio);
    workerScope.postMessage({ type: 'transcribing', language });

    const result = await transcriber(data.audio, {
      language,
      task: 'transcribe',
    });
    workerScope.postMessage({ type: 'transcription', text: result.text });
  } catch (error) {
    transcriberPromise = null;
    workerScope.postMessage({
      type: 'error',
      message: error instanceof Error ? error.message : String(error),
    });
  }
});
