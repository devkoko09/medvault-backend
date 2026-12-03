import multer from 'multer'

const ALLOWED = new Set(['application/pdf', 'image/jpeg', 'image/png'])

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 2 },
  fileFilter: (req, file, cb) =>
    ALLOWED.has(file.mimetype) ? cb(null, true) : cb(new Error('Only PDF, JPG or PNG files are allowed')),
})

export const handleUpload = (fields) => (req, res, next) =>
  upload.fields(fields)(req, res, (err) => {
    if (!err) return next()
    const message = err.code === 'LIMIT_FILE_SIZE' ? 'Each file must be 5 MB or less' : err.message
    res.status(400).json({ message })
  })