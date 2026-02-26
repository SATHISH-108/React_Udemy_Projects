import React from 'react'

import styled from 'styled-components'
const Wrapper= styled.aside`
display:none;
@media (min-width:900px){
    display:block;
}`

export default function BigSidebar() {
  return (
    <Wrapper>BigSidebar</Wrapper>
  )
}
