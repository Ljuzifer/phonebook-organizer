import { styled } from 'styled-components';

export const ProfileCard = styled.section`
  display: grid;
  grid-template-columns: 112px minmax(0, 1fr);
  align-items: center;
  gap: 24px;
  width: min(700px, 100%);
  margin: 0 auto;
  padding: clamp(16px, 3vw, 28px);
  border: 2px outset darkgrey;
  border-radius: 16px;
  background: rgba(202, 202, 202, 0.62);
  text-align: left;

  @media (max-width: 520px) {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    gap: 16px;
    text-align: center;
  }
`;

export const ProfileAvatar = styled.img`
  display: block;
  width: 112px;
  height: 112px;
  border: 3px outset #64748b;
  border-radius: 50%;
  object-fit: cover;

  @media (max-width: 520px) {
    width: 88px;
    height: 88px;
  }
`;

export const ProfileAvatarFallback = styled.div`
  display: grid;
  width: 112px;
  height: 112px;
  place-items: center;
  border: 3px outset #64748b;
  border-radius: 50%;
  background: #dbe4ee;
  color: midnightblue;
  font-size: 36px;
  font-weight: 800;

  @media (max-width: 520px) {
    width: 88px;
    height: 88px;
    font-size: 30px;
  }
`;

export const ProfileFields = styled.div`
  display: grid;
  gap: 16px;
  min-width: 0;
  width: 100%;
`;

export const ProfileField = styled.div`
  display: grid;
  gap: 5px;
  min-width: 0;
`;

export const ProfileLabel = styled.span`
  color: var(--app-muted);
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
`;

export const ProfileValue = styled.span`
  min-width: 0;
  color: midnightblue;
  font-size: clamp(16px, 2.5vw, 20px);
  font-weight: 700;
  overflow-wrap: anywhere;
`;
