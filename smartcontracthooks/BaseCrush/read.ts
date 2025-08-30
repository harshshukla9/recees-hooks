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

// Read Hooks for BaseCrush Contract
export const useBaseCrushGetAllScores = () => {
  return useReadContract({
    address: contractConfig.BaseCrush.contractAddress as `0x${string}`,
    abi: contractConfig.BaseCrush.abi,
    functionName: 'getAllScoresDescending',
  })
}

export const useBaseCrushGetMyProfile = () => {
  return useReadContract({
    address: contractConfig.BaseCrush.contractAddress as `0x${string}`,
    abi: contractConfig.BaseCrush.abi,
    functionName: 'getMyProfile',
  }) as {
    data: UserProfile | undefined
    isLoading: boolean
    error: any
  }
}

export const useBaseCrushGetMyScore = () => {
  const { address } = useAccount()
  return useReadContract({
    address: contractConfig.BaseCrush.contractAddress as `0x${string}`,
    abi: contractConfig.BaseCrush.abi,
    functionName: 'getScore',
    args: [address as `0x${string}`],
    query: {
      enabled: !!address,
    },
  })
}

export const useBaseCrushGetScore = (userAddress: string) => {
  return useReadContract({
    address: contractConfig.BaseCrush.contractAddress as `0x${string}`,
    abi: contractConfig.BaseCrush.abi,
    functionName: 'getScore',
    args: [userAddress as `0x${string}`],
    query: {
      enabled: !!userAddress,
    },
  })
}

export const useBaseCrushGetTopScores = (limit: number) => {
  return useReadContract({
    address: contractConfig.BaseCrush.contractAddress as `0x${string}`,
    abi: contractConfig.BaseCrush.abi,
    functionName: 'getTopScores',
    args: [BigInt(limit)],
  })
}

export const useBaseCrushGetTotalUsers = () => {
  return useReadContract({
    address: contractConfig.BaseCrush.contractAddress as `0x${string}`,
    abi: contractConfig.BaseCrush.abi,
    functionName: 'getTotalUsers',
  })
}

export const useBaseCrushGetUserRank = (userAddress: string) => {
  return useReadContract({
    address: contractConfig.BaseCrush.contractAddress as `0x${string}`,
    abi: contractConfig.BaseCrush.abi,
    functionName: 'getUserRank',
    args: [userAddress as `0x${string}`],
    query: {
      enabled: !!userAddress,
    },
  })
}

export const useBaseCrushHasProfile = (userAddress: string) => {
  return useReadContract({
    address: contractConfig.BaseCrush.contractAddress as `0x${string}`,
    abi: contractConfig.BaseCrush.abi,
    functionName: 'hasProfile',
    args: [userAddress as `0x${string}`],
    query: {
      enabled: !!userAddress,
    },
  })
}

export const useBaseCrushGetUserProfile = (userAddress: string) => {
  return useReadContract({
    address: contractConfig.BaseCrush.contractAddress as `0x${string}`,
    abi: contractConfig.BaseCrush.abi,
    functionName: 'getUserProfile',
    args: [userAddress as `0x${string}`],
    query: {
      enabled: !!userAddress,
    },
  })
}

export const useBaseCrushGetUserByFid = (fid: number) => {
  return useReadContract({
    address: contractConfig.BaseCrush.contractAddress as `0x${string}`,
    abi: contractConfig.BaseCrush.abi,
    functionName: 'getUserByFid',
    args: [BigInt(fid)],
    query: {
      enabled: !!fid,
    },
  })
}

// Utility hook for BaseCrush leaderboard data
export const useBaseCrushLeaderboard = (limit: number = 10) => {
  const { data: topScores, isLoading, error, refetch } = useBaseCrushGetTopScores(limit)
  const { data: totalUsers } = useBaseCrushGetTotalUsers()

  console.log("🔍 BaseCrush Leaderboard data:", { topScores, totalUsers, error });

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

// Hook for BaseCrush current user's game data
export const useBaseCrushMyGameData = () => {
  const { address } = useAccount()
  const { data: myProfile, isLoading: profileLoading } = useBaseCrushGetMyProfile()
  const { data: myRank, isLoading: rankLoading } = useBaseCrushGetUserRank(address || '')
  const { data: hasProfile } = useBaseCrushHasProfile(address || '')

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
