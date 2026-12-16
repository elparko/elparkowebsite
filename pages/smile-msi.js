import WritingLayout from '../components/WritingLayout';

export default function SmileMSI() {
  return (
    <WritingLayout>
      <p style={{ marginBottom: '20px', textAlign: 'center', fontSize: '1.1rem' }}>
        An open-source, local desktop app that turns raw mass spectrometry
        imaging data into annotated maps of tissue lipids, without writing code
        or uploading data to a server.
      </p>

      <h3>Overview</h3>
      <p style={{ marginBottom: '20px' }}>
        In a mass spectrometry imaging (MSI) experiment, the instrument records
        a full mass spectrum at each pixel of a thin tissue section. That gives
        a data cube where the spatial distribution of any molecule can be drawn
        as an image. SMILE-MSI (Spatial Mass Imaging of Lipid Environments)
        loads open imzML datasets, lets you browse ion images and spectra
        interactively, runs spatial segmentation and statistics, and assigns a
        putative lipid identity to each detected feature locally on your
        machine.
      </p>
      <p style={{ marginBottom: '20px' }}>
        Getting from a raw MSI file to an annotated list of discriminating lipids
        usually means moving between several tools: an image viewer, a separate
        environment for segmentation and statistics, and a third step to match
        masses to lipid identities. Many of those tools require a commercial
        license, custom scripts, or uploading data to a web service. SMILE-MSI
        puts the full workflow (loading, exploration, segmentation, comparison,
        annotation, and reporting) into one local desktop app and an importable
        Python library.
      </p>

      <h3>What it does</h3>
      <ul style={{ marginBottom: '20px', marginLeft: '20px' }}>
        <li>Loads imzML/ibd datasets with a lazy, out-of-core backend so files larger than RAM stay browsable.</li>
        <li>Interactive ion imaging for any m/z with normalization, hotspot contrast, colormaps, and three-channel RGB overlays.</li>
        <li>Preprocessing: baseline correction, smoothing, lock-mass recalibration, and a calibration check.</li>
        <li>Structure finding: peak picking, spatial-autocorrelation ranking, k-means and spatially-aware segmentation, PCA/NMF, and UMAP embeddings.</li>
        <li>Region statistics: exact rank-based ROC AUC with Mann-Whitney p-values and Benjamini-Hochberg FDR, computed per pixel.</li>
        <li>In-silico lipid annotation with top match and alternatives, adduct and isotope checks, a confidence label, and a target-decoy FDR estimate.</li>
        <li>Optional MS/MS confirmation against an importable spectral library.</li>
        <li>Multi-sample cohort analysis with batch correction and pseudoreplication-aware controls.</li>
        <li>Reproducibility: versioned analysis profiles with a random seed, plus generated provenance and methods reports.</li>
        <li>Exports: high-resolution ion images, formatted Excel reports, and a multi-page PDF data book with methods and references.</li>
      </ul>

      <h3>Design notes</h3>
      <p style={{ marginBottom: '20px' }}>
        The lipid database is generated in silico from class backbone formulas,
        so there is no external database file to ship or version and every
        candidate mass is reproducible from first principles. Every quantitative
        method is reimplemented from its primary publication so the codebase
        stays under the Apache-2.0 license; <code>METHODS.md</code> maps each
        algorithm to its source paper with DOIs. One registry of analysis steps
        backs the GUI, the in-app Python console, and the replayable flow
        format, so all three interfaces produce the same result.
      </p>

      <h3>Technical details</h3>
      <p style={{ marginBottom: '20px' }}>
        SMILE-MSI runs both as a desktop app (PySide6 and pyqtgraph) and as a
        Python package (<code>import smile_msi</code>). The imzML reader is lazy
        and out-of-core, and a chunked, compressed Zarr cache keeps arbitrary
        m/z ion images interactive without blowing up RAM on a laptop. The
        numeric core uses NumPy, SciPy, scikit-learn, and pandas. Pre-built
        Windows and macOS bundles (with no Python install needed) are published
        automatically to GitHub Releases on each version tag.
      </p>

      <p style={{ marginTop: '30px', textAlign: 'center', fontSize: '0.9rem' }}>
        <a
          href="https://github.com/elparko/SMILE-MSI"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--accent)', textDecoration: 'underline' }}
        >
          View source code on GitHub
        </a>
      </p>
    </WritingLayout>
  );
}
