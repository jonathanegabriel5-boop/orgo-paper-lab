# Orgo Paper Lab

Prototype for an organic chemistry study app focused on exam-style organic chemistry reactions.

Open `index.html` in a browser to use the app. The current version is static, so it does not need Node, npm, or a server. Manufacture Molecule uses a local vendored copy of the JSME sketcher.

## Publish

This app is ready for static hosting on GitHub Pages.

Recommended first deployment:

1. Create a new GitHub repository named `orgo-paper-lab`.
2. Push this folder to the repository.
3. In GitHub, open **Settings -> Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`.
6. Save. GitHub will publish the app at `https://<your-username>.github.io/orgo-paper-lab/`.

After that, future improvements update the same website when new commits are pushed to `main`.

## Checks

Run the drawing and chemistry audit checks from the project root:

```sh
osascript -l JavaScript tests/drawing-snapshots.jxa
osascript -l JavaScript tests/reaction-audit.jxa
```

## What works

- Drag starting reagents into the paper workspace.
- Drag a reaction arrow into the workspace.
- Drop arrow reagents directly onto the reaction arrow.
- Toggle molecule names, formulas, and functional class labels in Settings.
- Manufacture molecules with the embedded JSME sketcher, including rings, bond editing, stereochemistry, templates, SMILES export, and molfile export.
- Load supported SMILES/molfiles into the sketcher.
- Save the actual JSME drawing as the molecule preview.
- Render default organic starting materials/products through JSME depictions for consistent geometry.
- Resolve saved sketch names through PubChem when available, with SMILES as the fallback identifier.
- Apply the first generalized reaction rules to custom molecules, including Swern/PCC oxidation of alcohols.
- Click **Run Reaction** to check the setup against the lesson reaction set.
- Products appear to the right of the arrow when the setup matches a known reaction.

## Current reaction set

- Cyclohexene + HBr -> Bromocyclohexane
- Cyclohexene + H2, Pd/C -> Cyclohexane
- 1-Methylcyclohexene + 1. BH3  2. H2O2, OH- -> 2-Methylcyclohexanol
- 2-Butanol + PCC -> 2-Butanone
- Propan-2-one + NaBH4 -> Propan-2-ol
- 1-Bromobutane + NaOH -> Butan-1-ol

## Generalized rules started

- Primary alcohol + Swern/PCC oxidation -> aldehyde
- Secondary alcohol + Swern/PCC oxidation -> ketone
- Tertiary alcohol + Swern/PCC oxidation -> no reaction in this rule set
