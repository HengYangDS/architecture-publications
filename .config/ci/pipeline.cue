package ci

// The installed verification is the whole pipeline: hosted CI runs the portable full proof on
// each system .config/mise/mise.lock pins: Linux x64, Linux arm64 and macOS arm64. Checking a
// work against its repository needs that repository's checkout, so it runs only locally.

// The repository adds what the common model leaves open; CUE unifies this definition into the
// model before `ethos lane project` compiles the workflow.
#Verification: providers: github: {
	// A newer commit of a pull request or a newer push to a proposal branch supersedes the run
	// before it. The accepted and release branches and tags are never cancelled.
	concurrency: {
		group:                "${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}"
		"cancel-in-progress": "${{ github.event_name == 'pull_request' || startsWith(github.ref, 'refs/heads/proposal/') }}"
	}
	jobs: verify: steps: [
		// The checkout's ref is the submitted head, not the merge commit GitHub builds for a pull
		// request, so a run's evidence names a committed tree. The mise action runs with its cache
		// off so every run downloads the locked supply and checks its checksums and attestations.
		{with: "persist-credentials": false},
		{},
		{},
		{},
		{},
		{},
		{},
	]
}
