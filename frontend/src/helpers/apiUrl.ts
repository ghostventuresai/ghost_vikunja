export function resolveInitialApiUrl(injectedApiUrl: string, storedApiUrl: string | null): string {
	let apiUrl = injectedApiUrl

	if (storedApiUrl !== null && apiUrl === '') {
		apiUrl = storedApiUrl
	}

	if (apiUrl.endsWith('/')) {
		apiUrl = apiUrl.slice(0, -1)
	}

	return apiUrl
}
