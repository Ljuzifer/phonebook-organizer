import { Link } from 'react-router-dom';
import { styled } from 'styled-components';

export const ProfileLink = styled(Link)`
  display: inline-flex;
  min-width: 0;
  align-items: center;
  gap: 6px;
  color: var(--app-text);
  text-decoration: none;

  &:hover span {
    text-decoration: underline;
  }

  &:visited {
    color: var(--app-text);
  }

  img {
    width: 24px;
    height: 24px;
    flex: 0 0 24px;
    object-fit: cover;
    border-radius: 50%;
  }

  span {
    min-width: 0;
    max-width: 200px;
    font-weight: 700;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

export const AvatarFallback = styled.span`
  display: grid;
  width: 24px;
  height: 24px;
  flex: 0 0 24px;
  place-items: center;
  border: 1px solid #64748b;
  border-radius: 50%;
  background: #dbe4ee;
  color: midnightblue;
  font-size: 11px;
  font-weight: 800;
`;

export const Wrapper = styled.div`
  display: flex;
  min-width: 0;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;

  button {
    display: inline-flex;
    min-height: 28px;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    line-height: 1;
    padding: 2px 8px;
    border: 2px outset #000;
    border-radius: 22px;
    font-size: 11px;
    text-transform: uppercase;
    background-color: var(--app-surface-muted);
    color: #1f2937;
    transition:
      transform 180ms ease,
      background-color 180ms ease,
      color 180ms ease;

    &:hover {
      background-color: #1f2937;
      color: white;
      transform: scale(1.04);
    }
  }

  @media (max-width: 680px) {
    justify-content: flex-start;
    gap: 6px;

    ${ProfileLink} span {
      max-width: 100px;
    }

    button {
      min-height: 34px;
      padding: 3px 7px;
      font-size: 11px;
    }
  }

  @media (max-width: 420px) {
    gap: 4px;

    ${ProfileLink} img,
    ${AvatarFallback} {
      width: 21px;
      height: 21px;
      flex-basis: 21px;
    }

    ${ProfileLink} span {
      max-width: 76px;
      font-size: 12px;
    }

    button {
      min-height: 32px;
      padding: 3px 6px;
      font-size: 10px;
    }
  }
`;
