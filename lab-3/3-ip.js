function ipToNumber(ip = '127.0.0.1') {
  const parts = ip.split('.').map(Number);

  return parts.reduce((result, part) => {
    return (result << 8) | part;
  }, 0);
}

console.log(ipToNumber());
console.log(ipToNumber('10.0.0.1'));
console.log(ipToNumber('192.168.1.10'));
console.log(ipToNumber('8.8.8.8'));
