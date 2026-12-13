import React from "react";
import { withPrefix } from "gatsby";
import { Container } from "react-bootstrap";

const models = [
  {
    id: "dagger",
    title: "Arreton Down hoard dagger",
    modelUrl: "/glb/arreton_down_hoard_dagger_bm_1908_5-14_1.glb",
  },
  {
    id: "palstave",
    title: "Bronze Age palstave",
    modelUrl: "/glb/bronze_age_palstave_55_3-10_1.glb",
  },
  {
    id: "tankard",
    title: "Mary Rose wooden tankard",
    modelUrl: "/glb/mary_rose_a_wooden_tankard.glb",
  },
];

const ModelFilmstrip = () => {
  const [Viewer, setViewer] = React.useState(null);
  const [loadError, setLoadError] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState(models[0].id);

  React.useEffect(() => {
    let active = true;
    import("@micropasts/glb-model-viewer")
      .then(({ ModelViewer }) => {
        if (active) setViewer(() => ModelViewer);
      })
      .catch((error) => {
        console.error("Could not load the 3D model viewer:", error);
        if (active) setLoadError(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const playlist = models.map((model) => ({
    ...model,
    modelUrl: withPrefix(model.modelUrl),
  }));
  const current = playlist.find((model) => model.id === selectedId);

  return (
    <section className="bg-white py-5" aria-labelledby="model-filmstrip-heading">
      <Container >
        <h2 id="model-filmstrip-heading" className="display-5 mb-4 text-dark fw-bold text-center">
          Explore 3D models
        </h2>
        <div className="model-filmstrip-viewer">
          {loadError ? (
            <p role="alert">The 3D model viewer could not be loaded.</p>
          ) : Viewer ? (
            <Viewer
              {...current}
              playlist={playlist}
              showFilmstrip
              locale="en"
              initialBackground={"#090d16"}
              onSelectModel={(model) => setSelectedId(model.id)}
              initialTheme="light"
              showLocaleToggle={false}
              desktopRailControls={true}
            />
          ) : (
            <p role="status">Loading 3D model viewer...</p>
          )}
        </div>
      </Container>
    </section>
  );
};

export default ModelFilmstrip;
