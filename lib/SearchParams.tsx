import {  createLoader, parseAsString } from 'nuqs/server'

export const coordinatesSearchParams = {
  name: parseAsString.withDefault(""),
}

export const loadSearchParams = createLoader(coordinatesSearchParams)