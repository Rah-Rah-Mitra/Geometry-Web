const LEVELS = [
  { slug: "beginner", title: "Beginner" },
  { slug: "intermediate", title: "Intermediate" },
  { slug: "advanced", title: "Advanced" },
  { slug: "graduate", title: "Graduate" },
  { slug: "applied", title: "Applied" },
];

const LEARNER_GOALS = [
  { slug: "build-foundations", title: "Build foundations" },
  { slug: "visual-intuition", title: "Develop visual intuition" },
  { slug: "proof-theory", title: "Understand proofs and invariants" },
  { slug: "compute-implement", title: "Compute and implement" },
  { slug: "apply-model", title: "Apply to models and data" },
];

const LEARNING_MODES = [
  { slug: "chapter-path", title: "Sequential chapter path" },
  { slug: "visual-exploration", title: "Visual exploration" },
  { slug: "lab-computational", title: "Computational lab" },
  { slug: "reference-review", title: "Reference or review" },
];

const BACKGROUNDS = [
  { slug: "calculus-linear-algebra", title: "Calculus and linear algebra" },
  { slug: "proofs-topology", title: "Proofs and topology" },
  { slug: "analysis-pde", title: "Analysis and PDE" },
  { slug: "abstract-algebra", title: "Abstract algebra" },
  { slug: "programming", title: "Programming" },
  { slug: "stats-ml", title: "Statistics and ML" },
  { slug: "physics-mechanics", title: "Physics and mechanics" },
];

const FAMILIES = [
  {
    slug: "foundations-classical",
    title: "Foundations and Classical Geometry",
    description: "Axioms, constructions, Euclidean models, projective views, and the first language of geometry.",
    order: 10,
    color: "#b45309",
  },
  {
    slug: "metric-convex",
    title: "Metric, Convex and Discrete Geometry",
    description: "Distance, convexity, polytopes, curvature bounds, and discrete geometric structure.",
    order: 20,
    color: "#0f766e",
  },
  {
    slug: "curves-surfaces",
    title: "Curves, Surfaces and Local Differential Geometry",
    description: "Frames, forms, curvature, geodesics, and the local geometry of shapes.",
    order: 30,
    color: "#2563eb",
  },
  {
    slug: "manifolds-curvature",
    title: "Manifolds, Bundles and Riemannian Geometry",
    description: "Smooth manifolds, vector bundles, connections, curvature, and global Riemannian structure.",
    order: 40,
    color: "#7c3aed",
  },
  {
    slug: "topology",
    title: "Topology, Homotopy and Homology",
    description: "Topological spaces, manifolds, knots, homotopy, homology, and persistent structure.",
    order: 50,
    color: "#be123c",
  },
  {
    slug: "algebraic-complex",
    title: "Algebraic, Complex and Hodge Geometry",
    description: "Varieties, schemes, sheaves, complex manifolds, Kahler geometry, and Hodge theory.",
    order: 60,
    color: "#9333ea",
  },
  {
    slug: "symplectic-mechanics",
    title: "Symplectic, Contact and Mechanics",
    description: "Hamiltonian systems, symplectic and contact forms, Lagrangians, and holomorphic curves.",
    order: 70,
    color: "#c2410c",
  },
  {
    slug: "computational-graphics-vision-robotics",
    title: "Computational Geometry, Graphics, Vision and Robotics",
    description: "Algorithms, geometric data structures, rendering, cameras, reconstruction, and motion.",
    order: 80,
    color: "#0369a1",
  },
  {
    slug: "data-statistics-ml",
    title: "Geometry for Data, Statistics and ML",
    description: "Statistical manifolds, shape spaces, optimal transport, equivariance, and geometric learning.",
    order: 90,
    color: "#15803d",
  },
];

const family = (slug) => FAMILIES.find((entry) => entry.slug === slug);

const concept = ({
  slug,
  title,
  familySlug,
  level,
  summary,
  goals,
  prerequisites = [],
  keywords,
  modes,
  backgrounds,
  userIntents,
  courseHints = [],
}) => ({
  slug,
  title,
  familySlug,
  familyTitle: family(familySlug)?.title ?? familySlug,
  level,
  summary,
  goals,
  prerequisites,
  keywords,
  modes,
  backgrounds,
  userIntents,
  courseHints,
});

const CONCEPTS = [
  concept({
    slug: "euclidean-axioms-constructions",
    title: "Euclidean axioms and constructions",
    familySlug: "foundations-classical",
    level: "beginner",
    summary: "Start with incidence, congruence, straightedge-compass constructions, and coordinate foundations.",
    goals: ["build-foundations", "visual-intuition"],
    modes: ["chapter-path", "visual-exploration"],
    backgrounds: ["calculus-linear-algebra"],
    userIntents: ["I want the classical entry point.", "I want geometric language before abstractions."],
    keywords: ["euclid", "euclidean", "axiom", "construction", "compass", "straightedge", "incidence", "coordinate"],
  }),
  concept({
    slug: "projective-affine-transformations",
    title: "Projective, affine and transformation geometry",
    familySlug: "foundations-classical",
    level: "intermediate",
    summary: "Follow geometry through invariants, duality, cross-ratios, affine maps, conics, and transformations.",
    goals: ["proof-theory", "visual-intuition"],
    prerequisites: ["euclidean-axioms-constructions"],
    modes: ["chapter-path", "visual-exploration"],
    backgrounds: ["calculus-linear-algebra"],
    userIntents: ["I want to understand invariants under maps.", "I care about projective or affine viewpoints."],
    keywords: ["projective", "affine", "transformation", "cross ratio", "duality", "conic", "quadratic", "model"],
  }),
  concept({
    slug: "non-euclidean-models",
    title: "Non-Euclidean and model geometries",
    familySlug: "foundations-classical",
    level: "intermediate",
    summary: "Compare hyperbolic, elliptic, spherical, and model-based geometries through distance and curvature.",
    goals: ["visual-intuition", "proof-theory"],
    prerequisites: ["euclidean-axioms-constructions"],
    modes: ["chapter-path", "visual-exploration"],
    backgrounds: ["calculus-linear-algebra", "proofs-topology"],
    userIntents: ["I want to see what changes when Euclid's postulates change.", "I want geometry through models."],
    keywords: ["non-euclidean", "hyperbolic", "elliptic", "spherical", "cosmic topology", "poincare", "klein"],
  }),
  concept({
    slug: "metric-spaces-curvature",
    title: "Metric spaces, geodesics and curvature bounds",
    familySlug: "metric-convex",
    level: "intermediate",
    summary: "Study distance spaces, geodesics, CAT geometry, comparison ideas, and curvature without coordinates.",
    goals: ["proof-theory", "visual-intuition"],
    prerequisites: ["non-euclidean-models"],
    modes: ["chapter-path", "reference-review"],
    backgrounds: ["proofs-topology", "analysis-pde"],
    userIntents: ["I want geometry built from distance.", "I want curvature ideas without smoothness first."],
    courseHints: ["metric-geometry", "non-positive-curvature"],
    keywords: ["metric", "length space", "distance", "geodesic", "cat", "curvature bounded", "non-positive curvature", "comparison"],
  }),
  concept({
    slug: "convex-polytopes-discrete",
    title: "Convexity, polytopes and discrete geometry",
    familySlug: "metric-convex",
    level: "intermediate",
    summary: "Use convex sets, cones, polytopes, Helly-type theorems, Voronoi diagrams, and arrangements.",
    goals: ["compute-implement", "proof-theory"],
    prerequisites: ["euclidean-axioms-constructions"],
    modes: ["chapter-path", "lab-computational"],
    backgrounds: ["calculus-linear-algebra", "programming"],
    userIntents: ["I want finite geometric structures.", "I want problems that connect proofs with algorithms."],
    courseHints: ["discrete", "convex", "computational-geometry"],
    keywords: ["convex", "polytope", "polyhedra", "cone", "helly", "minkowski", "voronoi", "delaunay", "arrangement", "discrete"],
  }),
  concept({
    slug: "geometric-group-cat",
    title: "Geometric group theory and CAT spaces",
    familySlug: "metric-convex",
    level: "advanced",
    summary: "Move from groups to spaces through Cayley graphs, quasi-isometries, curvature bounds, and large-scale geometry.",
    goals: ["proof-theory"],
    prerequisites: ["metric-spaces-curvature", "topological-manifolds"],
    modes: ["chapter-path", "reference-review"],
    backgrounds: ["proofs-topology", "abstract-algebra"],
    userIntents: ["I want algebra seen geometrically.", "I want large-scale metric geometry."],
    courseHints: ["geometric-group-theory"],
    keywords: ["group theory", "cayley", "quasi-isometry", "cat", "hyperbolic group", "large scale", "non-positive curvature"],
  }),
  concept({
    slug: "curves-frames-forms",
    title: "Curves, frames and differential forms",
    familySlug: "curves-surfaces",
    level: "beginner",
    summary: "Build local differential geometry with curves, moving frames, one-forms, and the first fundamental form.",
    goals: ["visual-intuition", "build-foundations"],
    prerequisites: ["euclidean-axioms-constructions"],
    modes: ["chapter-path", "visual-exploration"],
    backgrounds: ["calculus-linear-algebra"],
    userIntents: ["I want curvature from calculus.", "I want diagrams and local shape intuition."],
    keywords: ["curve", "frame", "frenet", "form", "first fundamental form", "differential forms", "elastic curve"],
  }),
  concept({
    slug: "surfaces-curvature-geodesics",
    title: "Surfaces, curvature and geodesics",
    familySlug: "curves-surfaces",
    level: "intermediate",
    summary: "Study surfaces through Gauss maps, shape operators, Gaussian curvature, geodesics, and Gauss-Bonnet.",
    goals: ["visual-intuition", "proof-theory"],
    prerequisites: ["curves-frames-forms"],
    modes: ["chapter-path", "visual-exploration"],
    backgrounds: ["calculus-linear-algebra", "proofs-topology"],
    userIntents: ["I want the geometry of surfaces.", "I want curvature, geodesics and Gauss-Bonnet."],
    courseHints: ["curves-and-surfaces", "elementary-differential-geometry", "visual-differential-geometry"],
    keywords: ["surface", "gauss map", "shape operator", "principal curvature", "gaussian curvature", "mean curvature", "geodesic", "gauss-bonnet"],
  }),
  concept({
    slug: "minimal-elastic-willmore",
    title: "Minimal, elastic and variational surfaces",
    familySlug: "curves-surfaces",
    level: "advanced",
    summary: "Explore variational shape problems: minimal surfaces, elastic curves, Willmore energy, and geometric PDE.",
    goals: ["proof-theory", "apply-model"],
    prerequisites: ["surfaces-curvature-geodesics"],
    modes: ["chapter-path", "visual-exploration"],
    backgrounds: ["analysis-pde"],
    userIntents: ["I want geometry through energy minimization.", "I want shape problems with analysis."],
    courseHints: ["willmore", "elastic-curves"],
    keywords: ["minimal surface", "willmore", "elastic", "variational", "energy", "mean curvature", "geometric measure"],
  }),
  concept({
    slug: "smooth-manifolds-tangent-bundles",
    title: "Smooth manifolds and tangent bundles",
    familySlug: "manifolds-curvature",
    level: "intermediate",
    summary: "Learn charts, smooth maps, tangent and cotangent spaces, vector fields, forms, and bundles.",
    goals: ["build-foundations", "proof-theory"],
    prerequisites: ["surfaces-curvature-geodesics", "topological-manifolds"],
    modes: ["chapter-path", "reference-review"],
    backgrounds: ["calculus-linear-algebra", "proofs-topology"],
    userIntents: ["I want the language of modern geometry.", "I need manifolds before curvature or topology."],
    courseHints: ["smooth-manifolds", "differentiable-manifolds"],
    keywords: ["smooth manifold", "manifold", "tangent", "cotangent", "vector field", "differential form", "bundle", "submanifold"],
  }),
  concept({
    slug: "riemannian-connections-curvature",
    title: "Riemannian metrics, connections and curvature",
    familySlug: "manifolds-curvature",
    level: "advanced",
    summary: "Use metrics, Levi-Civita connections, curvature tensors, Jacobi fields, Ricci curvature, and comparison theory.",
    goals: ["proof-theory", "visual-intuition"],
    prerequisites: ["smooth-manifolds-tangent-bundles", "metric-spaces-curvature"],
    modes: ["chapter-path", "reference-review"],
    backgrounds: ["analysis-pde", "proofs-topology"],
    userIntents: ["I want modern curvature theory.", "I want the bridge from local tensors to global geometry."],
    courseHints: ["riemannian", "einstein-manifolds", "differential-geometry"],
    keywords: ["riemannian", "metric", "levi-civita", "connection", "curvature tensor", "ricci", "einstein", "jacobi", "comparison"],
  }),
  concept({
    slug: "lie-groups-symmetric-holonomy",
    title: "Lie groups, symmetric spaces and holonomy",
    familySlug: "manifolds-curvature",
    level: "graduate",
    summary: "Connect geometry with symmetry through Lie groups, homogeneous spaces, symmetric spaces, and holonomy.",
    goals: ["proof-theory", "apply-model"],
    prerequisites: ["riemannian-connections-curvature"],
    modes: ["chapter-path", "reference-review"],
    backgrounds: ["abstract-algebra", "proofs-topology"],
    userIntents: ["I want symmetry as organizing structure.", "I want a graduate route through curvature and groups."],
    courseHints: ["lie-groups", "symmetric-spaces", "foundations-of-differential-geometry"],
    keywords: ["lie group", "symmetric space", "homogeneous", "holonomy", "cartan", "principal bundle", "connection"],
  }),
  concept({
    slug: "topological-spaces-manifolds",
    title: "Topological spaces and manifolds",
    familySlug: "topology",
    level: "intermediate",
    summary: "Organize continuity, compactness, connectedness, quotient spaces, and topological manifolds.",
    goals: ["build-foundations", "proof-theory"],
    prerequisites: ["euclidean-axioms-constructions"],
    modes: ["chapter-path", "reference-review"],
    backgrounds: ["proofs-topology"],
    userIntents: ["I want rigorous topology foundations.", "I want topological manifolds before smooth ones."],
    courseHints: ["basic-topology", "topological-manifolds", "topology"],
    keywords: ["topology", "topological", "compact", "connected", "quotient", "cover", "separation", "manifold"],
  }),
  concept({
    slug: "fundamental-group-coverings-knots",
    title: "Fundamental groups, coverings and knots",
    familySlug: "topology",
    level: "advanced",
    summary: "Follow spaces through loops, covering spaces, van Kampen, knots, links, and low-dimensional invariants.",
    goals: ["proof-theory", "visual-intuition"],
    prerequisites: ["topological-spaces-manifolds"],
    modes: ["chapter-path", "visual-exploration"],
    backgrounds: ["proofs-topology"],
    userIntents: ["I want topology with pictures and invariants.", "I want knots, links and covering spaces."],
    courseHints: ["knots-links", "three-dimensional-geometry", "algebraic-topology"],
    keywords: ["fundamental group", "covering", "van kampen", "knot", "link", "low-dimensional", "three-dimensional", "invariant"],
  }),
  concept({
    slug: "homology-cohomology-persistence",
    title: "Homology, cohomology and persistence",
    familySlug: "topology",
    level: "advanced",
    summary: "Use chains, cochains, cell complexes, cohomology operations, persistence, and computational topology.",
    goals: ["proof-theory", "compute-implement"],
    prerequisites: ["fundamental-group-coverings-knots"],
    modes: ["chapter-path", "lab-computational"],
    backgrounds: ["proofs-topology", "programming"],
    userIntents: ["I want algebraic topology tools.", "I want topology that can be computed from data."],
    courseHints: ["algebraic-topology", "computational-topology", "differential-forms"],
    keywords: ["homology", "cohomology", "chain", "cochain", "cell complex", "simplicial", "persistence", "morse"],
  }),
  concept({
    slug: "varieties-polynomials-groebner",
    title: "Varieties, polynomial ideals and Groebner methods",
    familySlug: "algebraic-complex",
    level: "advanced",
    summary: "Start algebraic geometry with affine varieties, polynomial ideals, elimination, and Groebner bases.",
    goals: ["compute-implement", "proof-theory"],
    prerequisites: ["projective-affine-transformations"],
    modes: ["chapter-path", "lab-computational"],
    backgrounds: ["abstract-algebra", "programming"],
    userIntents: ["I want algebraic geometry from equations.", "I want computational algebraic geometry."],
    courseHints: ["ideals-varieties", "undergraduate-algebraic-geometry"],
    keywords: ["algebraic geometry", "variety", "ideal", "groebner", "polynomial", "nullstellensatz", "elimination", "commutative algebra"],
  }),
  concept({
    slug: "schemes-sheaves-cohomology",
    title: "Schemes, sheaves and cohomology",
    familySlug: "algebraic-complex",
    level: "graduate",
    summary: "Move to schemes, sheaves, divisors, cohomology, intersection ideas, and modern algebraic structure.",
    goals: ["proof-theory"],
    prerequisites: ["varieties-polynomials-groebner", "homology-cohomology-persistence"],
    modes: ["chapter-path", "reference-review"],
    backgrounds: ["abstract-algebra", "proofs-topology"],
    userIntents: ["I want the graduate algebraic geometry route.", "I want sheaves and cohomology as organizing tools."],
    courseHints: ["algebraic-geometry", "principles-of-algebraic-geometry"],
    keywords: ["scheme", "sheaf", "cohomology", "divisor", "intersection", "chow", "deformation", "monodromy"],
  }),
  concept({
    slug: "complex-kahler-hodge",
    title: "Complex, Kahler and Hodge geometry",
    familySlug: "algebraic-complex",
    level: "graduate",
    summary: "Study complex manifolds, holomorphic forms, Kahler metrics, Hodge decomposition, and Lefschetz theory.",
    goals: ["proof-theory", "visual-intuition"],
    prerequisites: ["riemannian-connections-curvature", "schemes-sheaves-cohomology"],
    modes: ["chapter-path", "reference-review"],
    backgrounds: ["analysis-pde", "abstract-algebra"],
    userIntents: ["I want geometry where complex analysis, topology and algebra meet.", "I want Hodge theory."],
    courseHints: ["complex-geometry", "hodge-theory"],
    keywords: ["complex geometry", "complex manifold", "holomorphic", "kahler", "kaehler", "hodge", "lefschetz", "harmonic"],
  }),
  concept({
    slug: "hamiltonian-lagrangian-mechanics",
    title: "Hamiltonian, Lagrangian and geometric mechanics",
    familySlug: "symplectic-mechanics",
    level: "advanced",
    summary: "Read mechanics geometrically through phase space, Hamiltonian flows, Lagrangians, momentum, and variational principles.",
    goals: ["apply-model", "proof-theory"],
    prerequisites: ["smooth-manifolds-tangent-bundles"],
    modes: ["chapter-path", "visual-exploration"],
    backgrounds: ["physics-mechanics", "calculus-linear-algebra"],
    userIntents: ["I want geometry for classical mechanics.", "I want phase space and variational principles."],
    courseHints: ["classical-mechanics"],
    keywords: ["mechanics", "hamiltonian", "lagrangian", "phase space", "momentum", "variational", "dynamical", "rigid body"],
  }),
  concept({
    slug: "symplectic-contact-foundations",
    title: "Symplectic and contact foundations",
    familySlug: "symplectic-mechanics",
    level: "graduate",
    summary: "Build symplectic and contact geometry through forms, Darboux and Moser methods, moment maps, and reduction.",
    goals: ["proof-theory"],
    prerequisites: ["hamiltonian-lagrangian-mechanics", "smooth-manifolds-tangent-bundles"],
    modes: ["chapter-path", "reference-review"],
    backgrounds: ["proofs-topology", "physics-mechanics"],
    userIntents: ["I want the core symplectic/contact toolkit.", "I want geometry around Hamiltonian systems."],
    courseHints: ["symplectic", "contact-topology"],
    keywords: ["symplectic", "contact", "darboux", "moser", "moment map", "poisson", "reduction", "hamiltonian"],
  }),
  concept({
    slug: "holomorphic-curves-floer",
    title: "J-holomorphic curves and Floer directions",
    familySlug: "symplectic-mechanics",
    level: "graduate",
    summary: "Continue into J-holomorphic curves, Gromov compactness, Floer ideas, Lagrangian intersections, and invariants.",
    goals: ["proof-theory"],
    prerequisites: ["symplectic-contact-foundations", "complex-kahler-hodge"],
    modes: ["chapter-path", "reference-review"],
    backgrounds: ["analysis-pde", "proofs-topology"],
    userIntents: ["I want modern symplectic topology.", "I want holomorphic curves and invariants."],
    courseHints: ["j-holomorphic", "symplectic-topology"],
    keywords: ["j-holomorphic", "holomorphic curve", "floer", "gromov", "lagrangian intersection", "pseudo-holomorphic"],
  }),
  concept({
    slug: "algorithms-triangulations-arrangements",
    title: "Algorithms, triangulations and arrangements",
    familySlug: "computational-graphics-vision-robotics",
    level: "applied",
    summary: "Study geometric algorithms: convex hulls, point location, triangulations, arrangements, and range searching.",
    goals: ["compute-implement"],
    prerequisites: ["convex-polytopes-discrete"],
    modes: ["lab-computational", "chapter-path"],
    backgrounds: ["programming", "calculus-linear-algebra"],
    userIntents: ["I want implementable geometry algorithms.", "I want data structures for geometric problems."],
    courseHints: ["computational-geometry"],
    keywords: ["computational geometry", "algorithm", "triangulation", "convex hull", "point location", "range searching", "arrangement", "delaunay"],
  }),
  concept({
    slug: "graphics-rendering-geometric-tools",
    title: "Graphics, rendering and geometric tools",
    familySlug: "computational-graphics-vision-robotics",
    level: "applied",
    summary: "Connect geometry to graphics pipelines, rendering, shading, meshes, cameras, and geometric tools.",
    goals: ["visual-intuition", "compute-implement"],
    prerequisites: ["projective-affine-transformations", "convex-polytopes-discrete"],
    modes: ["lab-computational", "visual-exploration"],
    backgrounds: ["programming", "calculus-linear-algebra"],
    userIntents: ["I want geometry for computer graphics.", "I want visual and computational tools."],
    courseHints: ["computer-graphics", "geometric-tools"],
    keywords: ["computer graphics", "graphics", "rendering", "ray tracing", "shading", "mesh", "camera", "geometric tools"],
  }),
  concept({
    slug: "vision-robotics-motion",
    title: "Vision, robotics and motion",
    familySlug: "computational-graphics-vision-robotics",
    level: "applied",
    summary: "Use geometry for cameras, multiple-view reconstruction, kinematics, manipulation, and motion planning.",
    goals: ["apply-model", "compute-implement"],
    prerequisites: ["projective-affine-transformations", "smooth-manifolds-tangent-bundles"],
    modes: ["lab-computational", "visual-exploration"],
    backgrounds: ["programming", "calculus-linear-algebra"],
    userIntents: ["I want geometry for robots or cameras.", "I want applied geometry with transformations and motion."],
    courseHints: ["robotic-manipulation", "modern-robotics", "multiple-view"],
    keywords: ["robot", "robotics", "manipulation", "kinematics", "motion planning", "vision", "multiple view", "epipolar", "reconstruction"],
  }),
  concept({
    slug: "information-statistical-manifolds",
    title: "Information geometry and statistical manifolds",
    familySlug: "data-statistics-ml",
    level: "applied",
    summary: "Study statistical models as geometric spaces with divergence, Fisher metrics, inference, and natural gradients.",
    goals: ["apply-model", "proof-theory"],
    prerequisites: ["riemannian-connections-curvature"],
    modes: ["chapter-path", "reference-review"],
    backgrounds: ["stats-ml", "calculus-linear-algebra"],
    userIntents: ["I want geometry for statistics.", "I want manifolds behind inference and information."],
    courseHints: ["information-geometry", "statistics"],
    keywords: ["information geometry", "statistics", "statistical", "inference", "fisher", "divergence", "natural gradient", "directional"],
  }),
  concept({
    slug: "optimal-transport-wasserstein",
    title: "Optimal transport and Wasserstein geometry",
    familySlug: "data-statistics-ml",
    level: "advanced",
    summary: "Learn transport maps, couplings, Wasserstein distances, gradient flows, and geometry on probability measures.",
    goals: ["apply-model", "proof-theory"],
    prerequisites: ["metric-spaces-curvature", "riemannian-connections-curvature"],
    modes: ["chapter-path", "lab-computational"],
    backgrounds: ["analysis-pde", "stats-ml"],
    userIntents: ["I want geometry on probability distributions.", "I want transport for analysis, data or ML."],
    courseHints: ["optimal-transport"],
    keywords: ["optimal transport", "wasserstein", "coupling", "transport map", "monge", "kantorovich", "gradient flow", "probability"],
  }),
  concept({
    slug: "geometric-deep-learning-shape",
    title: "Geometric deep learning and shape spaces",
    familySlug: "data-statistics-ml",
    level: "applied",
    summary: "Use symmetry, equivariance, graphs, manifolds, and shape spaces for machine learning and data analysis.",
    goals: ["apply-model", "compute-implement"],
    prerequisites: ["smooth-manifolds-tangent-bundles", "information-statistical-manifolds"],
    modes: ["lab-computational", "visual-exploration"],
    backgrounds: ["stats-ml", "programming"],
    userIntents: ["I want geometry for ML systems.", "I want shape analysis, graphs or equivariant learning."],
    courseHints: ["geometric-deep-learning", "shape-spaces", "manifolds-with-applications"],
    keywords: ["geometric deep learning", "machine learning", "deep learning", "shape space", "equivariance", "graph", "manifold learning", "geometric priors"],
  }),
];

const conceptBySlug = new Map(CONCEPTS.map((entry) => [entry.slug, entry]));

const normalizeText = (value) =>
  String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const includesKeyword = (text, keyword) => {
  const normalizedKeyword = normalizeText(keyword);
  if (!normalizedKeyword) return false;
  return text.includes(normalizedKeyword);
};

const notebookTitle = (notebook) => notebook.title ?? notebook.path.split("/").at(-1)?.replace(/\.ipynb$/, "") ?? "Notebook";

const parentDir = (notebookPath) => notebookPath.split("/").slice(0, -1).join("/");

const stripIndexNotebook = (notebookPath) =>
  notebookPath
    .replace(/\/00-book-index\.ipynb$/i, "")
    .replace(/\/00-part-index\.ipynb$/i, "")
    .replace(/\/00-index\.ipynb$/i, "");

const inferredUnitKind = (unitDir) => {
  const leaf = unitDir.split("/").at(-1)?.toLowerCase() ?? "";
  if (/^(chapter|chap|ch)[-_]?\d*/.test(leaf)) return "chapter";
  if (/^appendix/.test(leaf)) return "appendix";
  if (/^section/.test(leaf)) return "section";
  if (/^lecture/.test(leaf)) return "lecture";
  if (/^part/.test(leaf)) return "part";
  if (/^volume/.test(leaf)) return "volume";
  if (/intro|prelim|background|review/.test(leaf)) return "orientation";
  return "unit";
};

const titleFromDir = (value) =>
  value
    .split("/")
    .at(-1)
    ?.replace(/^\d+[-_]?/, "")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
    .replace(/\bAnd\b/g, "and")
    .replace(/\bOf\b/g, "of") ?? value;

const uniqueSorted = (values) => [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));

const courseSearchText = (course) =>
  normalizeText([
    course.title,
    course.track,
    course.trackTitle,
    course.difficulty,
    course.runtimeProfile,
    ...(course.tags ?? []),
  ].join(" "));

const scoreConcept = (conceptEntry, course, notebook, unitDir) => {
  const text = normalizeText([
    courseSearchText(course),
    notebookTitle(notebook),
    notebook.kind,
    notebook.path,
    unitDir.split("/").at(-1),
  ].join(" "));

  let score = 0;
  for (const keyword of conceptEntry.keywords) {
    if (includesKeyword(text, keyword)) {
      score += keyword.includes(" ") ? 4 : 2;
    }
  }

  for (const hint of conceptEntry.courseHints) {
    if (course.slug.includes(hint) || normalizeText(course.courseDir).includes(normalizeText(hint))) {
      score += 7;
    }
  }

  if (course.tags?.some((tag) => conceptEntry.keywords.some((keyword) => includesKeyword(normalizeText(tag), keyword)))) {
    score += 3;
  }

  return score;
};

const fallbackConceptSlug = (course) => {
  const haystack = courseSearchText(course);
  if (haystack.includes("symplectic") || haystack.includes("contact") || haystack.includes("mechanics")) {
    return "symplectic-contact-foundations";
  }
  if (haystack.includes("robot") || haystack.includes("vision")) return "vision-robotics-motion";
  if (haystack.includes("graphics")) return "graphics-rendering-geometric-tools";
  if (haystack.includes("computational")) return "algorithms-triangulations-arrangements";
  if (haystack.includes("statistics") || haystack.includes("information")) return "information-statistical-manifolds";
  if (haystack.includes("transport")) return "optimal-transport-wasserstein";
  if (haystack.includes("deep learning") || haystack.includes("shape")) return "geometric-deep-learning-shape";
  if (haystack.includes("algebraic")) return "varieties-polynomials-groebner";
  if (haystack.includes("complex") || haystack.includes("hodge")) return "complex-kahler-hodge";
  if (haystack.includes("topology") || haystack.includes("knot")) return "topological-spaces-manifolds";
  if (haystack.includes("riemannian") || haystack.includes("manifold")) return "smooth-manifolds-tangent-bundles";
  if (haystack.includes("metric") || haystack.includes("convex") || haystack.includes("discrete")) return "metric-spaces-curvature";
  if (haystack.includes("differential") || haystack.includes("surface") || haystack.includes("curve")) {
    return "surfaces-curvature-geodesics";
  }
  return "euclidean-axioms-constructions";
};

const classifyUnit = (course, notebook, unitDir) => {
  const ranked = CONCEPTS.map((entry) => ({
    concept: entry,
    score: scoreConcept(entry, course, notebook, unitDir),
  })).sort((a, b) => b.score - a.score || a.concept.title.localeCompare(b.concept.title));

  const selected = ranked.filter((entry) => entry.score >= 3).slice(0, 3);
  if (selected.length === 0) {
    return [conceptBySlug.get(fallbackConceptSlug(course))].filter(Boolean);
  }

  const topScore = selected[0].score;
  return selected.filter((entry) => entry.score >= Math.max(3, topScore - 4)).map((entry) => entry.concept);
};

const nearestPartAncestor = (unitDir, partDirs) =>
  [...partDirs]
    .filter((partDir) => unitDir !== partDir && unitDir.startsWith(`${partDir}/`))
    .sort((a, b) => b.length - a.length)[0] ?? null;

const launchAvailability = (notebook) => ({
  colab: Boolean(notebook.colab_url),
  github: Boolean(notebook.github_url),
  download: true,
  jupyterlite: notebook.links?.jupyterlite ?? null,
  binder: notebook.links?.binder ?? null,
});

const asMatch = ({ course, nodeId, order, score }) => ({
  nodeId,
  trackTitle: course.trackTitle,
  courseTitle: course.title,
  order,
  score,
});

export function buildRoadmapData({ manifest, courses, trackRecords, runtimeRecords, repository, generatedAt }) {
  const sourceCoursesByDir = new Map(manifest.courses.map((course) => [course.course_dir, course]));
  const sortedTracks = [...trackRecords].sort((a, b) => a.title.localeCompare(b.title));
  const trackIndex = new Map(sortedTracks.map((track, index) => [track.slug, index]));
  const trackRows = new Map(sortedTracks.map((track) => [track.slug, 0]));
  const matchesByConcept = new Map(CONCEPTS.map((entry) => [entry.slug, []]));
  let partCount = 0;
  let unitCount = 0;

  const nodes = [
    {
      id: "atlas:geometry",
      type: "atlas",
      title: "Geometry Atlas",
      subtitle: `${courses.length} books, ${manifest.summary?.notebook_count ?? 0} notebooks`,
      x: Math.max(0, (sortedTracks.length - 1) * 340),
      y: 0,
      depth: 0,
    },
  ];
  const edges = [];
  const pushEdge = (source, target, type = "contains") => {
    edges.push({ id: `e:${edges.length}`, source, target, type });
  };

  for (const track of sortedTracks) {
    const x = (trackIndex.get(track.slug) ?? 0) * 680;
    nodes.push({
      id: `track:${track.slug}`,
      type: "track",
      title: track.title,
      subtitle: `${track.courseCount} courses`,
      track: track.slug,
      trackTitle: track.title,
      x,
      y: 170,
      depth: 1,
      count: track.courseCount,
    });
    pushEdge("atlas:geometry", `track:${track.slug}`);
  }

  const sortedCourses = [...courses].sort(
    (a, b) =>
      (trackIndex.get(a.track) ?? 999) - (trackIndex.get(b.track) ?? 999) || a.title.localeCompare(b.title),
  );

  for (const course of sortedCourses) {
    const sourceCourse = sourceCoursesByDir.get(course.courseDir);
    const sourceNotebooks = sourceCourse?.notebooks ?? [];
    const trackSlug = course.track;
    const xBase = (trackIndex.get(trackSlug) ?? sortedTracks.length) * 680;
    const row = trackRows.get(trackSlug) ?? 0;
    const courseY = 330 + row * 88;
    trackRows.set(trackSlug, row + 1);

    const courseId = `course:${course.slug}`;
    nodes.push({
      id: courseId,
      type: "course",
      title: course.title,
      subtitle: `${course.notebookCount} notebooks`,
      track: course.track,
      trackTitle: course.trackTitle,
      courseSlug: course.slug,
      courseTitle: course.title,
      difficulty: course.difficulty,
      difficultyLabel: course.difficultyLabel,
      runtimeProfile: course.runtimeProfile,
      runtimeTitle: course.runtimeTitle,
      links: { course: `/courses/${course.slug}`, ...course.links },
      x: xBase + 80,
      y: courseY,
      depth: 2,
      count: course.notebookCount,
    });
    pushEdge(`track:${trackSlug}`, courseId);

    const partNotebooks = sourceNotebooks.filter((notebook) => notebook.kind === "part-index");
    const unitNotebooks = sourceNotebooks.filter((notebook) => notebook.kind === "unit-index");
    const partDirs = new Set(partNotebooks.map((notebook) => stripIndexNotebook(notebook.path)));
    const partIdByDir = new Map();
    const lessonByDir = new Map();

    for (const notebook of sourceNotebooks) {
      if (notebook.kind !== "lesson") continue;
      if (notebook.path.includes("/artifacts/") || notebook.path.includes("/executed/")) continue;
      const dir = parentDir(notebook.path);
      if (!lessonByDir.has(dir)) {
        lessonByDir.set(dir, notebook);
      }
    }

    for (const partNotebook of partNotebooks) {
      const partDir = stripIndexNotebook(partNotebook.path);
      const parentPart = nearestPartAncestor(partDir, new Set([...partDirs].filter((candidate) => candidate !== partDir)));
      const partId = `part:${partCount}`;
      partCount += 1;
      partIdByDir.set(partDir, partId);
      const partRow = trackRows.get(trackSlug) ?? 0;
      trackRows.set(trackSlug, partRow + 1);
      nodes.push({
        id: partId,
        type: "part",
        title: notebookTitle(partNotebook) || titleFromDir(partDir),
        subtitle: "Part",
        courseSlug: course.slug,
        path: partNotebook.path,
        availability: launchAvailability(partNotebook),
        x: xBase + 220,
        y: 330 + partRow * 88,
        depth: 3,
      });
      if (parentPart) {
        pushEdge(partIdByDir.get(parentPart) ?? courseId, partId);
      } else {
        pushEdge(courseId, partId);
      }
    }

    let previousUnitId = null;
    unitNotebooks.forEach((unitNotebook, unitOrder) => {
      const unitDir = stripIndexNotebook(unitNotebook.path);
      const launchNotebook = lessonByDir.get(unitDir) ?? unitNotebook;
      const concepts = classifyUnit(course, unitNotebook, unitDir);
      const families = uniqueSorted(concepts.map((entry) => entry.familySlug));
      const primaryConcept = concepts[0];
      const unitId = `unit:${unitCount}`;
      unitCount += 1;
      const unitRow = trackRows.get(trackSlug) ?? 0;
      trackRows.set(trackSlug, unitRow + 1);
      const parentPart = nearestPartAncestor(unitDir, partDirs);
      const availability = launchAvailability(launchNotebook);

      nodes.push({
        id: unitId,
        type: "unit",
        title: notebookTitle(unitNotebook) || titleFromDir(unitDir),
        courseSlug: course.slug,
        path: unitNotebook.path,
        lessonPath: launchNotebook.path,
        unitKind: inferredUnitKind(unitDir),
        conceptSlugs: concepts.map((entry) => entry.slug),
        familySlugs: families,
        availability,
        x: xBase + 360,
        y: 330 + unitRow * 88,
        depth: 4,
        order: unitOrder,
      });

      if (parentPart) {
        pushEdge(partIdByDir.get(parentPart) ?? courseId, unitId);
      } else {
        pushEdge(courseId, unitId);
      }
      if (previousUnitId) {
        pushEdge(previousUnitId, unitId, "next");
      }
      previousUnitId = unitId;

      const matchScore = scoreConcept(primaryConcept ?? conceptBySlug.get(fallbackConceptSlug(course)), course, unitNotebook, unitDir);
      const match = asMatch({
        course,
        nodeId: unitId,
        order: unitOrder,
        score: matchScore,
      });

      for (const conceptEntry of concepts) {
        matchesByConcept.get(conceptEntry.slug)?.push(match);
      }
    });
  }

  const concepts = CONCEPTS.map((entry) => {
    const matches = (matchesByConcept.get(entry.slug) ?? []).sort(
      (a, b) =>
        b.score - a.score ||
        a.trackTitle.localeCompare(b.trackTitle) ||
        a.courseTitle.localeCompare(b.courseTitle) ||
        a.order - b.order,
    );
    return {
      slug: entry.slug,
      title: entry.title,
      familySlug: entry.familySlug,
      familyTitle: entry.familyTitle,
      level: entry.level,
      summary: entry.summary,
      goals: entry.goals,
      prerequisites: entry.prerequisites,
      unlocks: [],
      modes: entry.modes,
      backgrounds: entry.backgrounds,
      userIntents: entry.userIntents,
      matchCount: matches.length,
      sampleNodeIds: matches.slice(0, 18).map((match) => match.nodeId),
    };
  });

  const conceptEdges = [];
  for (const entry of concepts) {
    for (const prerequisite of entry.prerequisites) {
      conceptEdges.push({ id: `edge:${prerequisite}:${entry.slug}`, source: prerequisite, target: entry.slug, type: "prerequisite" });
      const source = concepts.find((candidate) => candidate.slug === prerequisite);
      source?.unlocks.push(entry.slug);
    }
  }

  return {
    roadmap: {
      schemaVersion: 1,
      generatedAt,
      repository,
      summary: {
        familyCount: FAMILIES.length,
        conceptCount: CONCEPTS.length,
        chapterCount: nodes.filter((node) => node.type === "unit").length,
        matchCount: concepts.reduce((total, entry) => total + entry.matchCount, 0),
      },
      levels: LEVELS,
      goals: LEARNER_GOALS,
      modes: LEARNING_MODES,
      backgrounds: BACKGROUNDS,
      runtimeProfiles: runtimeRecords.map(({ slug, title }) => ({ slug, title })),
      families: FAMILIES,
      concepts,
      edges: conceptEdges,
    },
    mindmap: {
      schemaVersion: 1,
      generatedAt,
      repository,
      summary: {
        nodeCount: nodes.length,
        edgeCount: edges.length,
        trackCount: sortedTracks.length,
        courseCount: courses.length,
        chapterCount: nodes.filter((node) => node.type === "unit").length,
      },
      nodes,
      edges,
    },
  };
}
