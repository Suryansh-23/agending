import { createPublicClient, http, parseAbiItem } from "viem"
import { tempoModerato } from "viem/chains"

const rpcUrl =
  process.env.TEMPO_RPC_URL ?? "https://rpc.moderato.tempo.xyz"

const client = createPublicClient({
  chain: tempoModerato,
  transport: http(rpcUrl),
})

const transferWithMemoEvent = parseAbiItem(
  "event TransferWithMemo(address indexed from, address indexed to, uint256 amount, bytes32 indexed memo)",
)

async function poll(): Promise<void> {
  const fromBlock = 0n
  const toBlock = "latest" as const

  const logs = await client.getLogs({
    event: transferWithMemoEvent,
    fromBlock,
    toBlock,
  })

  console.log(`logs: ${logs.length}`)
}

poll().catch((error) => {
  console.error(error)
  process.exit(1)
})
