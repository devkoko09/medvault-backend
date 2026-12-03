export const requireApprovedOrg = (type) => async (req, res, next) => {
  try {
    const org = await Organisation.findById(req.user.organisation).select('type status')
    if (!org || (type && org.type !== type)) {
      return res.status(403).json({ message: `Only ${type || 'verified'} organisations can do this` })
    }
    if (org.status !== 'approved') return res.status(403).json({ message: 'Your organisation is not verified yet' })
    req.orgId = org._id
    req.orgType = org.type
    next()
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Something went wrong' })
  }
}