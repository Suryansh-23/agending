import { keccak256, stringToHex } from "viem"

export function memoFromInvoiceId(invoiceId: string): `0x${string}` {
  return keccak256(stringToHex(`agending:${invoiceId}`))
}

export function memoForCredit(invoiceId: string): `0x${string}` {
  return keccak256(stringToHex(`agending:credit:${invoiceId}`))
}
