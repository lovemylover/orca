import { delimiter } from 'node:path'
import { readWindowsDiscoveryPath } from '../../pty/environment/windows-app-path'
import type { AcpLaunchSpec } from './acp-launch-contract'

export function acpSearchPath(
  spec: AcpLaunchSpec,
  env: Readonly<Record<string, string>>,
  homePath: string
): string {
  return [
    readWindowsDiscoveryPath(env) ?? env.PATH ?? env.Path,
    ...spec.installDirectories({ env, homePath })
  ]
    .filter((entry): entry is string => Boolean(entry))
    .join(delimiter)
}
