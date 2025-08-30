import { useWriteContract } from 'wagmi'
import contractConfig from '../../lib/contract'

// Write Hooks for BaseCrush Contract
export const useBaseCrushSetScore = () => {
  const { data, writeContract, isPending, error, isSuccess } = useWriteContract()

  const setScore = (score: number, username: string, fid: number, pfp: string) => {
    console.log("🔍 BaseCrush - Attempting to save score:", score);
    console.log("🔍 Username:", username);
    console.log("🔍 FID:", fid);
    console.log("🔍 PFP:", pfp);
    console.log("🔍 Contract address:", contractConfig.BaseCrush.contractAddress);

    try {
      writeContract({
        address: contractConfig.BaseCrush.contractAddress as `0x${string}`,
        abi: contractConfig.BaseCrush.abi,
        functionName: 'setScore',
        args: [BigInt(score), username, BigInt(fid), pfp],
      })
      console.log("🔍 BaseCrush - Write contract called successfully");
    } catch (err) {
      console.error("🔍 BaseCrush - Error calling writeContract:", err);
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

export const useBaseCrushUpdateProfile = () => {
  const { data, writeContract, isPending, error, isSuccess } = useWriteContract()

  const updateProfile = (username: string, fid: number, pfp: string) => {
    console.log("🔍 BaseCrush - Attempting to update profile");
    console.log("🔍 Username:", username);
    console.log("🔍 FID:", fid);
    console.log("🔍 PFP:", pfp);
    console.log("🔍 Contract address:", contractConfig.BaseCrush.contractAddress);

    try {
      writeContract({
        address: contractConfig.BaseCrush.contractAddress as `0x${string}`,
        abi: contractConfig.BaseCrush.abi,
        functionName: 'updateProfile',
        args: [username, BigInt(fid), pfp],
      })
      console.log("🔍 BaseCrush - Update profile contract called successfully");
    } catch (err) {
      console.error("🔍 BaseCrush - Error calling updateProfile:", err);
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

export const useBaseCrushAddScore = () => {
  const { data, writeContract, isPending, error, isSuccess } = useWriteContract()

  const addScore = (score: number) => {
    console.log("🔍 BaseCrush - Attempting to add score:", score);
    console.log("🔍 Contract address:", contractConfig.BaseCrush.contractAddress);

    try {
      writeContract({
        address: contractConfig.BaseCrush.contractAddress as `0x${string}`,
        abi: contractConfig.BaseCrush.abi,
        functionName: 'addScore',
        args: [BigInt(score)],
      })
      console.log("🔍 BaseCrush - Add score contract called successfully");
    } catch (err) {
      console.error("🔍 BaseCrush - Error calling addScore:", err);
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
