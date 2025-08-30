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

// Read Hooks for HandCricket Contract
export const useHandCricketGetAllScores = () => {
  return useReadContract({
    address: contractConfig.HandCricket.contractAddress as `0x${string}`,
    abi: contractConfig.HandCricket.abi,
    functionName: 'getAllScoresDescending',
  })
}

export const useHandCricketGetMyProfile = () => {
  return useReadContract({
    address: contractConfig.HandCricket.contractAddress as `0x${string}`,
    abi: contractConfig.HandCricket.abi,
    functionName: 'getMyProfile',
  }) as {
    data: UserProfile | undefined
    isLoading: boolean
    error: any
  }
}

export const useHandCricketGetMyScore = () => {
  const { address } = useAccount()
  return useReadContract({
    address: contractConfig.HandCricket.contractAddress as `0x${string}`,
    abi: contractConfig.HandCricket.abi,
    functionName: 'getScore',
    args: [address as `0x${string}`],
    query: {
      enabled: !!address,
    },
  })
}

export const useHandCricketGetScore = (userAddress: string) => {
  return useReadContract({
    address: contractConfig.HandCricket.contractAddress as `0x${string}`,
    abi: contractConfig.HandCricket.abi,
    functionName: 'getScore',
    args: [userAddress as `0x${string}`],
    query: {
      enabled: !!userAddress,
    },
  })
}

export const useHandCricketGetTopScores = (limit: number) => {
  return useReadContract({
    address: contractConfig.HandCricket.contractAddress as `0x${string}`,
    abi: contractConfig.HandCricket.abi,
    functionName: 'getTopScores',
    args: [BigInt(limit)],
  })
}

export const useHandCricketGetTotalUsers = () => {
  return useReadContract({
    address: contractConfig.HandCricket.contractAddress as `0x${string}`,
    abi: contractConfig.HandCricket.abi,
    functionName: 'getTotalUsers',
  })
}

export const useHandCricketGetUserRank = (userAddress: string) => {
  return useReadContract({
    address: contractConfig.HandCricket.contractAddress as `0x${string}`,
    abi: contractConfig.HandCricket.abi,
    functionName: 'getUserRank',
    args: [userAddress as `0x${string}`],
    query: {
      enabled: !!userAddress,
    },
  })
}

export const useHandCricketHasProfile = (userAddress: string) => {
  return useReadContract({
    address: contractConfig.HandCricket.contractAddress as `0x${string}`,
    abi: contractConfig.HandCricket.abi,
    functionName: 'hasProfile',
    args: [userAddress as `0x${string}`],
    query: {
      enabled: !!userAddress,
    },
  })
}

export const useHandCricketGetUserProfile = (userAddress: string) => {
  return useReadContract({
    address: contractConfig.HandCricket.contractAddress as `0x${string}`,
    abi: contractConfig.HandCricket.abi,
    functionName: 'getUserProfile',
    args: [userAddress as `0x${string}`],
    query: {
      enabled: !!userAddress,
    },
  })
}

export const useHandCricketGetUserByFid = (fid: number) => {
  return useReadContract({
    address: contractConfig.HandCricket.contractAddress as `0x${string}`,
    abi: contractConfig.HandCricket.abi,
    functionName: 'getUserByFid',
    args: [BigInt(fid)],
    query: {
      enabled: !!fid,
    },
  })
}

// Utility hook for HandCricket leaderboard data
export const useHandCricketLeaderboard = (limit: number = 10) => {
  const { data: topScores, isLoading, error, refetch } = useHandCricketGetTopScores(limit)
  const { data: totalUsers } = useHandCricketGetTotalUsers()

  console.log("🔍 HandCricket Leaderboard data:", { topScores, totalUsers, error });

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

// Hook for HandCricket current user's game data
export const useHandCricketMyGameData = () => {
  const { address } = useAccount()
  const { data: myProfile, isLoading: profileLoading } = useHandCricketGetMyProfile()
  const { data: myRank, isLoading: rankLoading } = useHandCricketGetUserRank(address || '')
  const { data: hasProfile } = useHandCricketHasProfile(address || '')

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
