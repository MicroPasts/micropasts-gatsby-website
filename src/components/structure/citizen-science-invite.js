import React from "react";
import { Button, Col, Container, Row } from "react-bootstrap";

const CitizenScienceInvite = () => (
  <section className="py-5 bg-light" aria-labelledby="citizen-science-invite-heading">
    <Container>
      <Row className="justify-content-center">
        <Col lg={8} className="text-center">
          <span className="text-success text-uppercase fw-bold">Try something new</span>
          <h2 id="citizen-science-invite-heading" className="display-5 mt-3 mb-4 text-dark fw-bold">
            Discover our new citizen science platform
          </h2>
          <p className="lead mb-4">
            Help shape the next chapter of crowd-powered research. Try our new
            citizen science platform and request an invite to get involved.
          </p>
          <Button variant="dark" size="lg" href="https://citsci.museologi.st">
            Try the platform and request an invite
          </Button>
        </Col>
      </Row>
    </Container>
  </section>
);

export default CitizenScienceInvite;
