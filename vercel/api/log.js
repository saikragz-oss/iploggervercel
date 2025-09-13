export default function handler(req, res) {
  const rawIp =
    req.headers['x-forwarded-for'] ||
    req.headers['x-real-ip'] ||
    req.headers['x-vercel-forwarded-for'] ||
    req.connection?.remoteAddress ||
    req.socket?.remoteAddress ||
    'unknown';

  let cleanedIp = rawIp;
  if (rawIp.includes('::ffff:')) {
    cleanedIp = rawIp.split('::ffff:')[1];
  } else if (rawIp.includes(':')) {
    cleanedIp = rawIp.split(':').pop();
  }

  console.log(`Raw IP: ${rawIp} | Cleaned IP: ${cleanedIp} | Time: ${new Date().toISOString()}`);
  res.status(200).send(`IP logged: ${cleanedIp}`);
}
