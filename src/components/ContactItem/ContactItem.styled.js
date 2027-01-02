import { Link } from 'react-router-dom';
import { styled } from 'styled-components';

export const ListItem = styled.div`
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 8px;
  color: var(--app-text);
  border: 2px outset darkgrey;
  padding: 7px 8px;
  border-radius: 14px;
  background: rgba(202, 202, 202, 0.45);
  cursor: pointer;
  transition: transform 150ms ease, box-shadow 150ms ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 16px rgba(15, 23, 42, 0.1);
  }

  @media (max-width: 420px) {
    gap: 6px;
    padding: 6px;
  }
`;

export const ListItemLink = styled(Link)`
  display: flex;
  align-items: center;
  min-width: 0;
  gap: 8px;
  padding-left: 0;
  flex: 1;
  color: var(--app-text);
  text-decoration: none;

  &:visited {
    color: var(--app-text);
  }

  > svg {
    width: 17px;
    height: 17px;
    flex: 0 0 17px;
    color: #475569;
  }

  > div:last-child {
    display: flex;
    min-width: 0;
    flex: 1;
    flex-direction: column;
    gap: 4px;
  }

  > div:last-child > span {
    min-width: 0;
    margin: 0 2px;
    color: midnightblue;
    font-size: 15px;
    font-weight: 700;
    font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande',
      'Lucida Sans', Arial, sans-serif;
    overflow-wrap: anywhere;
  }

  > div:last-child p {
    display: block;
    min-width: 0;
    margin: 0 2px;
    color: var(--app-muted);
    font-size: 12px;
    font-weight: 600;
    overflow-wrap: anywhere;
    word-break: break-word;
  }

  > div:last-child b {
    color: midnightblue;
    overflow-wrap: anywhere;
    word-break: break-word;
  }
`;

export const Avatar = styled.span`
  display: grid;
  width: 42px;
  height: 42px;
  flex: 0 0 42px;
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
    width: 34px;
    height: 34px;
    flex-basis: 34px;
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
  display: block;
  font-size: 13px;
  font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande',
    'Lucida Sans', Arial, sans-serif;
  flex: 0 0 auto;
  padding: 2px 8px;
  height: fit-content;
  color: white;
  background-color: black;
  border-radius: 13px;
  transition: transform 800ms cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    background-color: transparent;
    color: buttonborder;
    transform: scale(1.08);
  }

  @media (max-width: 420px) {
    padding: 1px 6px;
    font-size: 11px;
  }
`;
