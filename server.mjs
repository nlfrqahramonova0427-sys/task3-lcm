import http from 'node:http';

const ALLOWED_SUFFIX = '/nlfrqahramonova0427_gmail_com';

function parseNatural(raw) {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!/^[1-9]\d*$/.test(trimmed)) return null;
  return BigInt(trimmed);
}

function gcd(a, b) {
  while (b !== 0n) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function lcm(a, b) {
  return (a / gcd(a, b)) * b;
}

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (req.method !== 'GET' || !url.pathname.endsWith(ALLOWED_SUFFIX)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('NaN');
    return;
  }

  const x = parseNatural(url.searchParams.get('x'));
  const y = parseNatural(url.searchParams.get('y'));

  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });

  if (x === null || y === null) {
    res.end('NaN');
    return;
  }

  res.end(lcm(x, y).toString());
});

server.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});