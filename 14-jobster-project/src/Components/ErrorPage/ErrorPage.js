import React from 'react'
import { Link } from 'react-router-dom'
import styled from "styled-components"
import pageNotFoundImage from "../images/pageNotFoundImage.jpg"
const ErrorPage=() =>{
  return (
    <PageNotFoundContainer>
        <Image src={pageNotFoundImage} alt="pageNotFoundImage"/>
        <Heading>Ohh! Page Not Found</Heading>
        <p>We can't seem to find the page you're looking for</p>
        <Link to="/">Back To Home</Link>
    </PageNotFoundContainer>
  )
}
const PageNotFoundContainer=styled.div`
display:flex;
flex-direction:column;
justify-content:center;
align-items:center;

`;
const Image= styled.img`
height:200px;
width:300px;
`
const Heading= styled.h1`
font-size:20px;
`

export default ErrorPage