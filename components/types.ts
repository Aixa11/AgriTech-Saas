// Type definitions for GeoTIFF processing

// TypedArray union type for handling different numeric array types from GeoTIFF
export type TypedArray =
  | Int8Array
  | Uint8Array
  | Uint8ClampedArray
  | Int16Array
  | Uint16Array
  | Int32Array
  | Uint32Array
  | Float32Array
  | Float64Array

// GeoTIFF Analysis Result
export interface GeoTIFFAnalysis {
  fileName: string
  size: string
  dimensions: string
  bands: number
  projection: string
  extent: {
    north: number | string
    south: number | string
    east: number | string
    west: number | string
  }
  statistics: {
    ndvi: {
      min: number | string
      max: number | string
      mean: number | string
    }
    moisture: {
      min: number
      max: number
      mean: number
    }
    temperature: {
      min: number
      max: number
      mean: number
    }
  }
  recommendations: string[]
}

// Field data for Argentina farm simulation
export interface FieldData {
  id: number
  name: string
  lat: number
  lng: number
  humidity: number
  temp: number
  crop: string
}
