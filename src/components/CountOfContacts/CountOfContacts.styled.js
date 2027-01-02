import { styled } from 'styled-components';

export const ItemsCount = styled.span`
  display: inline-flex;
  justify-content: space-between;
  /* align-items: center; */
  width: min(333px, 100%);
  margin-bottom: 12px;
  font-size: clamp(15px, 3vw, 18px);
  font-weight: 600;
  font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande',
    'Lucida Sans', Arial, sans-serif;
`;
