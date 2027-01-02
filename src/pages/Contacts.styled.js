import styled, { createGlobalStyle } from 'styled-components';
import ContactsImage from '../images/contacts.jpg';

export const ContactsGlobalStyle = createGlobalStyle`
body{
      background-image: url(${ContactsImage});
}`;

export const ContactsDesk = styled.div`
  display: grid;
  grid-template-columns: minmax(260px, 0.75fr) minmax(0, 1.55fr);
  align-items: start;
  gap: 24px;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
`;

export const ContactSidebar = styled.aside`
  position: sticky;
  top: 16px;
  z-index: 1;
  min-width: 0;

  > form {
    margin-bottom: 0;
  }

  @media (max-width: 760px) {
    position: static;
  }
`;

export const ContactDirectory = styled.section`
  min-width: 0;
  width: 100%;
`;
