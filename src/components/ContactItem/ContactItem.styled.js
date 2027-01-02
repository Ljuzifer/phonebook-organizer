import { Link } from 'react-router-dom';
import { styled } from 'styled-components';

export const ListItem = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr);
  min-width: 0;
  gap: 8px 12px;
  color: var(--app-text);
  border: 2px outset darkgrey;
  padding: 8px;
  border-radius: 13px;
  background: rgba(202, 202, 202, 0.45);
  transition: transform 150ms ease, box-shadow 150ms ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 16px rgba(15, 23, 42, 0.1);
  }

  @media (max-width: 420px) {
    grid-template-columns: 44px minmax(0, 1fr);
    gap: 8px;
    padding: 6px;
  }
`;

export const ListItemLink = styled(Link)`
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: 52px minmax(0, 1fr);
  align-items: start;
  min-width: 0;
  gap: 12px;
  padding: 0;
  color: var(--app-text);
  text-decoration: none;

  &:visited {
    color: var(--app-text);
  }

  @media (max-width: 420px) {
    grid-template-columns: 44px minmax(0, 1fr);
    gap: 8px;
  }

`;

export const ContactContent = styled.div`
  display: grid;
  min-width: 0;
  gap: 6px;
`;

export const ContactSummary = styled.div`
  display: flex;
  min-width: 0;
  align-items: center;
  min-height: 28px;
  padding-right: 92px;

  @media (max-width: 420px) {
    padding-right: 76px;
  }
`;

export const ContactName = styled.span`
  display: block;
  min-width: 0;
  flex: 1;
  margin: 0;
  color: midnightblue;
  font-size: 15px;
  font-weight: 700;
  font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande',
    'Lucida Sans', Arial, sans-serif;
  overflow-wrap: anywhere;
`;

export const ContactDetails = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 8px 14px;
  min-width: 0;
  padding: 2px 2px 2px 0;
  border-top: 1px solid rgba(100, 116, 139, 0.45);
`;

export const ContactDetail = styled.p`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px;
  min-width: 0;
  margin: 0;
  color: var(--app-muted);
  font-size: 12px;
  font-weight: 600;
  text-align: left;
  overflow-wrap: anywhere;
  word-break: break-word;

  span {
    flex: 0 0 auto;
  }

  b {
    min-width: 0;
    color: midnightblue;
    overflow-wrap: anywhere;
    word-break: break-word;
  }
`;

export const ContactNoteEditor = styled.div`
  display: grid;
  grid-column: 2;
  min-width: 0;
`;

export const ContactNoteField = styled.textarea`
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 22px;
  padding: 2px 6px;
  border: 1px solid #64748b;
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.82);
  color: var(--app-text);
  font: inherit;
  font-size: 12px;
  line-height: 1.2;
  resize: vertical;

  &:focus {
    border-color: var(--app-accent);
  }

  &:disabled {
    cursor: wait;
    opacity: 0.7;
  }
`;

export const Avatar = styled.span`
  display: grid;
  width: 52px;
  height: 52px;
  flex: 0 0 52px;
  place-items: center;
  overflow: hidden;
  border: 2px outset #64748b;
  border-radius: 50%;
  background: ${({ $hue }) => `hsl(${$hue} 38% 82%)`};
  color: ${({ $hue }) => `hsl(${$hue} 42% 28%)`};

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 420px) {
    width: 44px;
    height: 44px;
    flex-basis: 44px;
  }
`;

export const AvatarInitials = styled.span`
  max-width: 100%;
  margin: 0;
  color: inherit;
  font-size: 12px;
  font-weight: 800;
  line-height: 1;
  overflow-wrap: normal;
`;

export const DelBtnItem = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 1;
  display: inline-flex;
  height: 24px;
  min-height: 24px;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande',
    'Lucida Sans', Arial, sans-serif;
  padding: 1px 7px;
  border: 2px outset darkgrey;
  color: white;
  background-color: black;
  border-radius: 8px;
  transition: transform 800ms cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    background-color: transparent;
    color: buttonborder;
    transform: scale(1.08);
  }

  @media (max-width: 420px) {
    top: 6px;
    right: 6px;
    height: 22px;
    min-height: 22px;
    padding: 1px 6px;
    font-size: 10px;
  }
`;
