// import React from 'react'
// import styled from 'styled-components'
// const Paragraph=styled.p`
// display:none;
// //none - The element is completely removed (kanipinchadu hide)
// @media(min-width:800px){
//     display:block;
//     //block - displays an element (kanipisthadi visible)
// }
// `
// export default function SmallSidebar() {
//   return (
//     <div>
//         <h4>SmallSidebar</h4>
//         <Paragraph>hello paragraph</Paragraph>
//     </div>
//   )
// }



import React from 'react'
import { FaTimes } from 'react-icons/fa'
import { useDispatch } from 'react-redux'
import styled from 'styled-components'
import { toggleSidebar } from '../Features/user/userSlice'

const Wrapper=styled.aside`
display:block;
@media (min-width:900px){
    display:none;
}
`

export default function SmallSidebar() {
  const dispatch=useDispatch()
  const toggle=()=>{
    dispatch(toggleSidebar())
  }
  return (
    <Wrapper>
      <h4>SmallSidebar</h4>
      <button onClick={toggle}><FaTimes/></button>
      <p>nav links</p>
    </Wrapper>
  )
}

