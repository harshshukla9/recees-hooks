import { useWriteContract } from 'wagmi'
import contractConfig from '../../lib/contract'

// Write Hooks for HandCricket Contract
export const useHandCricketSetScore = () => {
  const { data, writeContract, isPending, error, isSuccess } = useWriteContract()

  const setScore = (score: number, username: string, fid: number, pfp: string) => {
    console.log("🔍 HandCricket - Attempting to save score:", score);
    console.log("🔍 Username:", username);
    console.log("🔍 FID:", fid);
    console.log("🔍 PFP:", pfp);
    console.log("🔍 Contract address:", contractConfig.HandCricket.contractAddress);

    try {
      writeContract({
        address: contractConfig.HandCricket.contractAddress as `0x${string}`,
        abi: contractConfig.HandCricket.abi,
        functionName: 'setScore',
        args: [BigInt(score), username, BigInt(fid), pfp],
      })
      console.log("🔍 HandCricket - Write contract called successfully");
    } catch (err) {
      console.error("🔍 HandCricket - Error calling writeContract:", err);
    }
  }

  return {
    setScore,
    isPending,
    isConfirming: isPending,
    isSuccess,
    error,
    hash: data,
  }
}

export const useHandCricketUpdateProfile = () => {
  const { data, writeContract, isPending, error, isSuccess } = useWriteContract()

  const updateProfile = (username: string, fid: number, pfp: string) => {
    console.log("🔍 HandCricket - Attempting to update profile");
    console.log("🔍 Username:", username);
    console.log("🔍 FID:", fid);
    console.log("🔍 PFP:", pfp);
    console.log("🔍 Contract address:", contractConfig.HandCricket.contractAddress);

    try {
      writeContract({
        address: contractConfig.HandCricket.contractAddress as `0x${string}`,
        abi: contractConfig.HandCricket.abi,
        functionName: 'updateProfile',
        args: [username, BigInt(fid), pfp],
      })
      console.log("🔍 HandCricket - Update profile contract called successfully");
    } catch (err) {
      console.error("🔍 HandCricket - Error calling updateProfile:", err);
    }
  }

  return {
    updateProfile,
    isPending,
    isConfirming: isPending,
    isSuccess,
    error,
    hash: data,
  }
}

export const useHandCricketAddScore = () => {
  const { data, writeContract, isPending, error, isSuccess } = useWriteContract()

  const addScore = (score: number) => {
    console.log("🔍 HandCricket - Attempting to add score:", score);
    console.log("🔍 Contract address:", contractConfig.HandCricket.contractAddress);

    try {
      writeContract({
        address: contractConfig.HandCricket.contractAddress as `0x${string}`,
        abi: contractConfig.HandCricket.abi,
        functionName: 'addScore',
        args: [BigInt(score)],
      })
      console.log("🔍 HandCricket - Add score contract called successfully");
    } catch (err) {
      console.error("🔍 HandCricket - Error calling addScore:", err);
    }
  }

  return {
    addScore,
    isPending,
    isConfirming: isPending,
    isSuccess,
    error,
    hash: data,
  }
}
