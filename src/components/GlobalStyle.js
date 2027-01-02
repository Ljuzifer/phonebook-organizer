import { styled, createGlobalStyle } from 'styled-components';
import 'modern-normalize';

export const GlobalStyle = createGlobalStyle`
:root {
  --app-text: #172033;
  --app-muted: #475569;
  --app-accent: #475569;
  --app-accent-hover: #1f2937;
  --app-surface: rgba(202, 202, 202, 0.84);
  --app-surface-muted: rgba(144, 144, 144, 0.8);
  --app-border: #64748b;
  --app-shadow: 0 10px 24px rgba(15, 23, 42, 0.18);
  --app-content-width: 1200px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  background-color: #dbe4ee;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  background-repeat: no-repeat;
  background-size: cover;
  background-attachment: fixed;
  overflow-x: clip;

  scroll-behavior: smooth;
  color: var(--app-text);
  transition: background-color 250ms ease, color 250ms ease;

  &::-webkit-scrollbar {
    appearance: none;
    background: transparent;
    width: 0;
    /* height: 0; */
  }

  /* .main{
      transform: scale(0.2);
      transition: transform 800 ease-in-out;

      &:hover{
        transform: scale(1.2);
      }
  } */
}


code {
  font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New',
    monospace;
}

h1,
h2,
h3,
h4,
p {
  margin: 0;
  font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  line-height: 1.2;
}

ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

button {
  cursor: pointer;
  font: inherit;
}

input,
textarea,
select {
  font: inherit;
}

button:focus-visible,
a:focus-visible,
input:focus-visible,
textarea:focus-visible,
select:focus-visible {
  outline: 3px solid rgba(14, 116, 144, 0.55);
  outline-offset: 2px;
}
`;

export const Box = styled.div`
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  margin: clamp(16px, 2vw, 24px) auto;
  padding: clamp(20px, 4vw, 40px);
  height: fit-content;
  border: 4px outset #000;
  border-radius: 13px;
  background-color: rgba(119, 136, 153, 0.8);
  box-shadow: var(--app-shadow);
  text-align: center;
  /* animation: start 2s;

  @keyframes start {
    from {
      height: 0;
    }
    to {
      height: fit-content;
    }
  } */

  h1,
  h2,
  h3 {
    max-width: 100%;
    margin: 0 auto 28px;
    padding: 4px 8px;
    border: 4px outset midnightblue;
    border-radius: 8px;
    background-color: lightgoldenrodyellow;
    color: midnightblue;
    overflow-wrap: anywhere;
  }

  > h1 {
    width: max-content;
    font-size: clamp(24px, 4vw, 34px);
    letter-spacing: 0.03em;
  }

  b {
    color: var(--app-text);
    // color: midnightblue;
    font-size: 15px;
  }
`;
