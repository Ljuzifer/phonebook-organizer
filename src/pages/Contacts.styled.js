import styled, { createGlobalStyle } from 'styled-components';
import ContactsImage from '../images/contacts.jpg';

export const ContactsGlobalStyle = createGlobalStyle`
body{
      background-image: url(${ContactsImage});
}`;

export const ContactsDesk = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  align-items: start;
  gap: 24px;

  > div {
    min-width: 0;
  }

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
`;
