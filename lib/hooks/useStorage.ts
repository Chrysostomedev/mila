// lib/hooks/useStorage.ts
// Upload via Cloudinary (gratuit, sans Firebase Storage)
// Remplace uploadBytesResumable qui nécessite le forfait Blaze Firebase
//
// SETUP (5 minutes) :
// 1. Créer un compte sur https://cloudinary.com (gratuit — 25GB)
// 2. Dashboard → Settings → Upload → "Add upload preset" → Mode: Unsigned → Save
// 3. Copier le Cloud Name (en haut du Dashboard) et le nom du preset
// 4. Ajouter dans .env.local :
//    NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=xxxx
//    NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=xxxx
"use client"

import { useState, useCallback } from "react"

interface UseStorageReturn {
  upload:         (file: File, path: string) => Promise<string>
  uploadMultiple: (files: File[], folder: string) => Promise<string[]>
  remove:         (url: string) => Promise<void>
  progress:       number
  uploading:      boolean
  error:          string | null
  reset:          () => void
}

async function uploadToCloudinary(
  file: File,
  folder: string,
  onProgress: (pct: number) => void
): Promise<string> {
  const cloudName    = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET

  if (!cloudName || !uploadPreset) {
    throw new Error(
      "Cloudinary non configuré. Ajoutez NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME et NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET dans .env"
    )
  }

  const formData = new FormData()
  formData.append("file",          file)
  formData.append("upload_preset", uploadPreset)
  formData.append("folder",        `mila/${folder}`)

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()

    // Progression réelle via XHR
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        onProgress(Math.round((e.loaded / e.total) * 100))
      }
    }

    xhr.onload = () => {
      if (xhr.status === 200) {
        const data = JSON.parse(xhr.responseText)
        resolve(data.secure_url as string)
      } else {
        reject(new Error(`Erreur Cloudinary : ${xhr.status} ${xhr.statusText}`))
      }
    }

    xhr.onerror = () => reject(new Error("Erreur réseau lors de l'upload"))

    xhr.open("POST", `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`)
    xhr.send(formData)
  })
}

export function useStorage(): UseStorageReturn {
  const [progress,  setProgress]  = useState(0)
  const [uploading, setUploading] = useState(false)
  const [error,     setError]     = useState<string | null>(null)

  const upload = useCallback((file: File, path: string): Promise<string> => {
    // path = "galerie/timestamp-nom.jpg" → on extrait le dossier
    const folder = path.split("/")[0] ?? "general"

    return new Promise(async (resolve, reject) => {
      setUploading(true)
      setProgress(0)
      setError(null)

      try {
        const url = await uploadToCloudinary(file, folder, setProgress)
        setProgress(100)
        setUploading(false)
        resolve(url)
      } catch (err: any) {
        setError(err.message)
        setUploading(false)
        reject(err)
      }
    })
  }, [])

  const uploadMultiple = useCallback(async (
    files: File[],
    folder: string
  ): Promise<string[]> => {
    setUploading(true)
    setError(null)
    const urls: string[] = []

    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      try {
        // Progression globale : i/total + progression individuelle/total
        const url = await uploadToCloudinary(file, folder, (pct) => {
          setProgress(Math.round(((i + pct / 100) / files.length) * 100))
        })
        urls.push(url)
      } catch (err: any) {
        setError(`Erreur sur ${file.name} : ${err.message}`)
        setUploading(false)
        throw err
      }
    }

    setProgress(100)
    setUploading(false)
    return urls
  }, [])

  // Cloudinary : la suppression nécessite l'API Admin (côté serveur)
  // Pour l'instant on ignore silencieusement — les images Cloudinary
  // peuvent être gérées depuis le dashboard cloudinary.com
  const remove = useCallback(async (_url: string): Promise<void> => {
    console.info("Suppression Cloudinary : à gérer depuis le dashboard cloudinary.com")
  }, [])

  const reset = useCallback(() => {
    setProgress(0)
    setUploading(false)
    setError(null)
  }, [])

  return { upload, uploadMultiple, remove, progress, uploading, error, reset }
}