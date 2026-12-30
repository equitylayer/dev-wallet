import { numberToHex } from 'viem'

import { chainChangedEvent } from '~/messengers/page-events'
import { sendPageEvent } from '~/messengers/sendPageEvent'
import { networkStore, sessionsStore } from '~/zustand'

import { hydrated } from './pending-requests'

/**
 * Sends connected sites `chainChanged` when the wallet's chain changes. It
 * comes from the background, so a site hears of it with the side panel
 * closed too. Set up once: each call sends its own event.
 *
 * It waits for the network to load, so a starting worker doesn't take that
 * for a change. It compares chain ids, not rpcUrls: two networks can share a
 * chain. A network whose node hasn't answered has no known chain (`-1`): it
 * is skipped, and compared with the last known one once it answers.
 */
export async function setupChainChanged() {
  await hydrated(networkStore)
  let known = networkStore.getState().network.chainId
  networkStore.subscribe(({ network: { chainId } }) => {
    if (chainId === known || !(chainId > 0)) return
    known = chainId
    void sendPageEvent(
      chainChangedEvent(
        numberToHex(chainId),
        sessionsStore.getState().sessions,
      ),
    )
  })
}
