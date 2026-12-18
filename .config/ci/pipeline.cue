package ci

// The installed verification is the whole pipeline: hosted CI runs the portable full proof on
// each system .config/mise/mise.lock pins: Linux x64, Linux arm64 and macOS arm64. Checking a
// work against its repository needs that repository's checkout, so it runs only locally.

// The repository adds what the common model leaves open; CUE unifies this definition into the
// model before `ethos lane project` compiles the workflow.
#Verification: providers: github: {
	// A pull request and a proposal branch share a group across their runs so a newer run cancels the
	// one before it. Every other run has a group of its own, because GitHub cancels a pending run when
	// a newer run enters the same group even with cancellation off: dev, main, tags and manual runs
	// keep every run.
	concurrency: {
		group:                "${{ github.workflow }}-${{ github.event.pull_request.number || (github.event_name == 'push' && startsWith(github.ref, 'refs/heads/proposal/') && github.ref) || github.run_id }}"
		"cancel-in-progress": "${{ github.event_name == 'pull_request' || (github.event_name == 'push' && startsWith(github.ref, 'refs/heads/proposal/')) }}"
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
