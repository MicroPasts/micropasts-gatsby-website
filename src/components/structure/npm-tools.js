import React from "react";
import { Card, Carousel, Col, Container, Row } from "react-bootstrap";
import { withPrefix } from "gatsby";

const npmTools = [
  {
    title: "@micropasts/chrono-manifest",
    description: "A timeline built around IIIF manifests, 3D models, CSV data and visualisations.",
    image: "/tools/chrono-manifest.png",
    url: "https://micropasts.github.io/chrono-manifest/",
  },
  {
    title: "@micropasts/glb-model-viewer",
    description: "A lightweight component for displaying interactive GLB 3D models.",
    image: "/tools/glb-model-viewer.png",
    url: "https://micropasts.github.io/glb-viewer/",
  },
  {
    title: "@micropasts/iiif-viewer",
    description: "A compact web viewer for exploring IIIF images, 3D models and manifests.",
    image: "/tools/iiif-viewer.png",
    url: "https://micropasts.github.io/iiif-viewer/",
  },
  {
    title: "@micropasts/linked-art-viewer",
    description: "Linked Art records brought together in an interactive network graph.",
    image: "/tools/linked-art-viewer.png",
    url: "https://micropasts.github.io/linked-art-viewer/",
  },
  {
    title: "@micropasts/provenance-timeline",
    description: "Linked Art provenance, custody transfers and historical gaps made visible.",
    image: "/tools/provenance-timeline.png",
    url: "https://micropasts.github.io/provenance-timeline/",
  },
  {
    title: "@micropasts/3d-model-paradata-builder",
    description: "A browser tool for creating structured 3D model capture and processing records.",
    image: "/tools/3d-model-paradata-builder.png",
    url: "https://micropasts.github.io/3d-model-paradata-builder/",
  },
  {
    title: "@micropasts/dicom-viewer",
    description: "A lightweight component for displaying DICOM medical images.",
    image: "/tools/dicom-viewer.png",
    url: "https://micropasts.github.io/dicom-viewer/",
  },
  {
    title: "@micropasts/rti-viewer",
    description: "A lightweight component for displaying RTI (Reflectance Transformation Imaging) files.",
    image: "/tools/rti-viewer.png",
    url: "https://micropasts.github.io/rti-viewer/",
  },
  {
    title: "@micropasts/linked-art-toolkit",
    description: "A toolkit for working with Linked Art data.",
    image: "/tools/linked-art-toolkit.png",
    url: "https://micropasts.github.io/linked-art-toolkit/",
  },
  {
    title: "@micropasts/story-viewer",
    description: "A browser tool for creating structured stories using IIIF, 3D, Linked Art, narrative and more.",
    image: "/tools/story-viewer.png",
    url: "https://micropasts.github.io/story-viewer/",
  },
  {
    title: "@micropasts/glb-compressor",
    description: "A tool for compressing GLB 3D model files.",
    image: "/tools/glb-compressor.png",
    url: "https://micropasts.github.io/glb-compressor/",
  },
  {
    title: "@micropasts/cultural-sensitivity-auditor",
    description: "A tool for auditing cultural sensitivity in heritage science projects.",
    image: "/tools/cultural-sensitivity.png",
    url: "https://micropasts.github.io/cultural-sensitivity-auditor/#/overview/",
  },
  {
    title: "@micropasts/didactic",
    description: "A lightweight component for creating museum label text with AI",
    image: "/tools/didactic.png",
    url: "https://micropasts.github.io/didactic/",
  },
  {
    title: "@micropasts/splat-viewer",
    description: "A lightweight component for displaying Gaussian Splat data.",
    image: "/tools/splat-viewer.png",
    url: "https://micropasts.github.io/splat-viewer/",
  }

];

const ToolCard = ({ tool }) => (
  <Card className="border-0 shadow-sm h-100 npm-tool-card">
    <a
      href={tool.url}
      target="_blank"
      rel="noreferrer"
      aria-label={`Visit ${tool.title}`}
      className="npm-tool-image-link"
    >
      <Card.Img
        variant="top"
        src={withPrefix(tool.image)}
        alt={`Preview of ${tool.title}`}
        className="npm-tool-image"
      />
    </a>
    <Card.Body className="d-flex flex-column p-4">
      <Card.Title as="h3" className="h5 fw-bold text-success mb-3">
        {tool.title}
      </Card.Title>
      <Card.Text className="mb-4">{tool.description}</Card.Text>
      <a
        href={tool.url}
        target="_blank"
        rel="noreferrer"
        className="btn btn-dark mt-auto align-self-start"
      >
        Visit project
      </a>
    </Card.Body>
  </Card>
);

const NpmTools = () => (
  <section className="npm-tools-slider py-5 bg-light" aria-labelledby="npm-tools-heading">
    <Container>
      <span className="text-success mb-3 d-block text-uppercase fw-bold ls-xl text-center">
        Micro Open-source tools 
      </span>
      <h2 id="npm-tools-heading" className="display-5 mt-3 mb-5 text-dark fw-bold text-center">
        Tools to support heritage science research
      </h2>

      <Carousel
        interval={6000}
        pause="hover"
        indicators
        controls
        className="npm-tools-carousel pb-5"
      >
        {Array.from({ length: Math.ceil(npmTools.length / 2) }, (_, index) => index * 2).map((startIndex) => (
          <Carousel.Item key={startIndex}>
            <Row className="justify-content-center g-4 px-lg-5 px-3">
              {npmTools.slice(startIndex, startIndex + 2).map((tool) => (
                <Col key={tool.title} md={6} className="d-flex">
                  <ToolCard tool={tool} />
                </Col>
              ))}
            </Row>
          </Carousel.Item>
        ))}
      </Carousel>
    </Container>
  </section>
);

export default NpmTools;
