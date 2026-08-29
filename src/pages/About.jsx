function About() {
  return (
    <main>
      <h1>About NoteX</h1>
      <p style={{ textAlign: "center", maxWidth: "480px", margin: "0 auto 1rem" }}>
        NoteX is a simple note-taking app where you can jot down titles and
        descriptions for anything you want to remember. Your notes are saved
        right in your browser, so they'll be there next time you visit.
      </p>

      <div style={{ maxWidth: "480px", margin: "2rem auto" }}>
        <h2>What you can do</h2>
        <ul style={{ margin: "1rem 0", paddingLeft: "1.5rem", lineHeight: "1.8" }}>
          <li>Create a note with a title and description</li>
          <li>View all your notes as cards on the home page</li>
          <li>Delete a note you no longer need</li>
          <li>Come back anytime — your notes stay saved locally</li>
        </ul>
      </div>

      <div style={{ maxWidth: "480px", margin: "2rem auto" }}>
        <h2>How it works</h2>
        <p style={{ textAlign: "center", lineHeight: "1.6" }}>
          NoteX uses your browser's local storage to keep your notes, so
          there's no account, no sign-in, and no server involved. That also
          means your notes are tied to this browser — clearing your browser
          data will clear your notes too.
        </p>
      </div>

      <div style={{ maxWidth: "480px", margin: "2rem auto 3rem", textAlign: "center" }}>
        <h2>Built with</h2>
        <p>React, and a bit of localStorage magic ✨</p>
      </div>
    </main>
  )
}

export default About