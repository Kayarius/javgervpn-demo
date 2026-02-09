// Real VPN provider website links
// These will be replaced with affiliate links when affiliate partnerships are established
export const vpnLinks: Record<string, string> = {
  ExpressVPN: "https://www.expressvpn.com",
  NordVPN: "https://nordvpn.com",
  Surfshark: "https://surfshark.com",
  CyberGhost: "https://www.cyberghostvpn.com",
  "Private Internet Access": "https://www.privateinternetaccess.com",
  PIA: "https://www.privateinternetaccess.com",
};

export function getVpnLink(name: string): string {
  return vpnLinks[name] || "#";
}
