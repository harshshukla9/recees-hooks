import { useReadContract, useAccount } from 'wagmi'
import contractConfig from '../../lib/contract'

export interface UserScore {
  user: string
  score: bigint
  username?: string
  fid?: bigint
  pfp?: string
}

export interface UserProfile {
  user: string
  score: bigint
  username?: string
  fid?: bigint
  pfp?: string
}

export interface LeaderboardEntry {
  user: string
  score: number
  rank?: number
  username?: string
  fid?: number
  pfp?: string
}

// Read Hooks for SnakeAndLadders Contract
export const useSnakeAndLaddersGetAllScores = () => {
  return useReadContract({
    address: contractConfig.SnakeAndLadders.contractAddress as `0x${string}`,
    abi: contractConfig.SnakeAndLadders.abi,
    functionName: 'getAllScoresDescending',
  })
}

export const useSnakeAndLaddersGetMyProfile = () => {
  return useReadContract({
    address: contractConfig.SnakeAndLadders.contractAddress as `0x${string}`,
    abi: contractConfig.SnakeAndLadders.abi,
    functionName: 'getMyProfile',
  }) as {
    data: UserProfile | undefined
    isLoading: boolean
    error: any
  }
}

export const useSnakeAndLaddersGetMyScore = () => {
  const { address } = useAccount()
  return useReadContract({
    address: contractConfig.SnakeAndLadders.contractAddress as `0x${string}`,
    abi: contractConfig.SnakeAndLadders.abi,
    functionName: 'getScore',
    args: [address as `0x${string}`],
    query: {
      enabled: !!address,
    },
  })
}

export const useSnakeAndLaddersGetScore = (userAddress: string) => {
  return useReadContract({
    address: contractConfig.SnakeAndLadders.contractAddress as `0x${string}`,
    abi: contractConfig.SnakeAndLadders.abi,
    functionName: 'getScore',
    args: [userAddress as `0x${string}`],
    query: {
      enabled: !!userAddress,
    },
  })
}

export const useSnakeAndLaddersGetTopScores = (limit: number) => {
  return useReadContract({
    address: contractConfig.SnakeAndLadders.contractAddress as `0x${string}`,
    abi: contractConfig.SnakeAndLadders.abi,
    functionName: 'getTopScores',
    args: [BigInt(limit)],
  })
}

export const useSnakeAndLaddersGetTotalUsers = () => {
  return useReadContract({
    address: contractConfig.SnakeAndLadders.contractAddress as `0x${string}`,
    abi: contractConfig.SnakeAndLadders.abi,
    functionName: 'getTotalUsers',
  })
}

export const useSnakeAndLaddersGetUserRank = (userAddress: string) => {
  return useReadContract({
    address: contractConfig.SnakeAndLadders.contractAddress as `0x${string}`,
    abi: contractConfig.SnakeAndLadders.abi,
    functionName: 'getUserRank',
    args: [userAddress as `0x${string}`],
    query: {
      enabled: !!userAddress,
    },
  })
}

export const useSnakeAndLaddersHasProfile = (userAddress: string) => {
  return useReadContract({
    address: contractConfig.SnakeAndLadders.contractAddress as `0x${string}`,
    abi: contractConfig.SnakeAndLadders.abi,
    functionName: 'hasProfile',
    args: [userAddress as `0x${string}`],
    query: {
      enabled: !!userAddress,
    },
  })
}

export const useSnakeAndLaddersGetUserProfile = (userAddress: string) => {
  return useReadContract({
    address: contractConfig.SnakeAndLadders.contractAddress as `0x${string}`,
    abi: contractConfig.SnakeAndLadders.abi,
    functionName: 'getUserProfile',
    args: [userAddress as `0x${string}`],
    query: {
      enabled: !!userAddress,
    },
  })
}

export const useSnakeAndLaddersGetUserByFid = (fid: number) => {
  return useReadContract({
    address: contractConfig.SnakeAndLadders.contractAddress as `0x${string}`,
    abi: contractConfig.SnakeAndLadders.abi,
    functionName: 'getUserByFid',
    args: [BigInt(fid)],
    query: {
      enabled: !!fid,
    },
  })
}

// Utility hook for SnakeAndLadders leaderboard data
export const useSnakeAndLaddersLeaderboard = (limit: number = 10) => {
  const { data: topScores, isLoading, error, refetch } = useSnakeAndLaddersGetTopScores(limit)
  const { data: totalUsers } = useSnakeAndLaddersGetTotalUsers()

  console.log("🔍 SnakeAndLadders Leaderboard data:", { topScores, totalUsers, error });

  const leaderboardData: LeaderboardEntry[] = Array.isArray(topScores)
    ? topScores.map((entry: any, index: number) => ({
        user: entry.user,
        score: Number(entry.score),
        rank: index + 1,
        username: entry.username,
        fid: entry.fid ? Number(entry.fid) : undefined,
        pfp: entry.pfp,
      }))
    : []

  return {
    leaderboard: leaderboardData,
    isLoading,
    error,
    refetch,
    totalUsers: totalUsers ? Number(totalUsers) : 0,
  }
}

// Hook for SnakeAndLadders current user's game data
export const useSnakeAndLaddersMyGameData = () => {
  const { address } = useAccount()
  const { data: myProfile, isLoading: profileLoading } = useSnakeAndLaddersGetMyProfile()
  const { data: myRank, isLoading: rankLoading } = useSnakeAndLaddersGetUserRank(address || '')
  const { data: hasProfile } = useSnakeAndLaddersHasProfile(address || '')

  return {
    myScore: (myProfile as UserProfile)?.score ? Number((myProfile as UserProfile).score) : 0,
    myRank: myRank ? Number(myRank) : 0,
    hasScore: hasProfile || false,
    isLoading: profileLoading || rankLoading,
    address,
    username: (myProfile as UserProfile)?.username,
    fid: (myProfile as UserProfile)?.fid ? Number((myProfile as UserProfile).fid) : undefined,
    pfp: (myProfile as UserProfile)?.pfp,
  }
}
