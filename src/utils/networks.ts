import type { Network } from '~/zustand/network'

/**
 * The network a site's `wallet_switchEthereumChain` means: the first of those
 * on the chain. The approval shows it and the background switches to it, so
 * both pick it here.
 */
export function networkOnChain<N extends Pick<Network, 'chainId'>>(
  networks: readonly N[],
  chainId: number,
): N | undefined {
  return networks.find((network) => network.chainId === chainId)
}
