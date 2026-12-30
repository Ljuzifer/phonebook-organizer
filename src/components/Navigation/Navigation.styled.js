import { NavLink } from 'react-router-dom';
import { styled } from 'styled-components';

export const NavThumb = styled.nav``;

export const NavigationLink = styled(NavLink)`
  display: inline-block;
  text-decoration: none;
  padding: 4px;
  font-weight: 700;
  // color: midnightblue;
  color: #1f2937;
  // border: 4px outset midnightblue;
    border: 4px outset #94A3B8;
  // background-color: lightgoldenrodyellow;
    background-color: #94A3B8;
  width: 122px;
  border-radius: 8px;
  padding-left: 8px;
  padding-right: 8px;
  /* margin: auto; */
  margin-right: 13px;
  transition: transform 800ms cubic-bezier(0.4, 0, 0.2, 1);

  &.active,
  &:hover,
  &:focus {
    // color: lightgoldenrodyellow;
    color: #F8FAFC;
    // background-color: midnightblue;
    background-color: #334155;
    transform: scale(1.08);
  }
`;
