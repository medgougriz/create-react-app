import React from "react";
import { Card, Container } from "react-bootstrap";
import Name from "./component/Name";
import Price from "./component/Price";
import Description from "./component/Description";
import Image from "./component/Image";

function App() {
  const firstName = "Mohamed gougriz"; 

  return (
    <Container className="mt-5 d-flex flex-column align-items-center">
      <Card style={{ width: "22rem", boxShadow: "0px 4px 12px rgba(0,0,0,0.2)" }}>
        <Card.Body className="text-center">
          <Image />
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div className="mt-3 text-center">
        <h4>
          {firstName ? `Hello, ${firstName}!` : "Hello, there!"}
        </h4>
        {firstName && (
          <p>
            👋
          </p>
        )}
      </div>
    </Container>
  );
}

export default App;

