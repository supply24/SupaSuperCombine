import React from 'react'
import {Col, Row} from 'react-bootstrap'
import { Link } from 'react-router-dom'

const Dashboard = () => {
  

    
  return (
   
      <Row>  
      <Col md={3} className="bg-light sidebar">
      Dashboard</Col>
      <Col md={12} className="sidebar-item">
            <Link to="/">Home</Link>
          </Col></Row>      
  
  )
}

export default Dashboard
