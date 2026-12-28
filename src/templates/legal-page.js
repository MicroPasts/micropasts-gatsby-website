import React from "react";
import { graphql } from "gatsby";
import { Container, Col, Row } from "react-bootstrap";
import Layout from "../components/layout";
import Seo from "../components/structure/seo";

const LegalPage = ({ data }) => {
  const { frontmatter, html } = data.markdownRemark;

  return (
    <Layout>
      <Container fluid className="py-5 bg-white">
        <Container>
          <Row className="justify-content-center">
            <Col lg={9} xl={8}>
              <h1 className="fw-bold mb-2">{frontmatter.title}</h1>
              {frontmatter.lastUpdated && (
                <p className="text-muted mb-4">
                  Last updated: {frontmatter.lastUpdated}
                </p>
              )}
              <div
                className="post-body"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </Col>
          </Row>
        </Container>
      </Container>
    </Layout>
  );
};

export const Head = ({ data }) => {
  const { title, description, slug } = data.markdownRemark.frontmatter;
  return (
    <Seo
      title={`${title} - MicroPasts`}
      description={description}
      pathname={slug}
    />
  );
};

export const query = graphql`
  query ($id: String!) {
    markdownRemark(id: { eq: $id }) {
      frontmatter {
        title
        description
        slug
        lastUpdated
      }
      html
    }
  }
`;

export default LegalPage;
