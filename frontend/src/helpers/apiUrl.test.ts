import {describe, expect, it} from 'vitest'

import {resolveInitialApiUrl} from './apiUrl'

describe('resolveInitialApiUrl', () => {
	it('keeps the injected api url when a stale stored url exists', () => {
		const apiUrl = resolveInitialApiUrl('/api/v1', 'https://tasks.example.com/api/v1')

		expect(apiUrl).toBe('/api/v1')
	})

	it('uses the stored api url when no api url was injected', () => {
		const apiUrl = resolveInitialApiUrl('', 'https://tasks.example.com/api/v1')

		expect(apiUrl).toBe('https://tasks.example.com/api/v1')
	})

	it('removes a trailing slash from the selected api url', () => {
		const apiUrl = resolveInitialApiUrl('/api/v1/', 'https://tasks.example.com/api/v1/')

		expect(apiUrl).toBe('/api/v1')
	})

	it('keeps an empty api url when neither source provides one', () => {
		const apiUrl = resolveInitialApiUrl('', null)

		expect(apiUrl).toBe('')
	})
})
