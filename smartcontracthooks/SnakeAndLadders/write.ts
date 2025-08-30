import { useWriteContract } from 'wagmi'
import contractConfig from '../../lib/contract'

// Write Hooks for SnakeAndLadders Contract
export const useSnakeAndLaddersSetScore = () => {
  const { data, writeContract, isPending, error, isSuccess } = useWriteContract()

  const setScore = (score: number, username: string, fid: number, pfp: string) => {
    console.log("🔍 SnakeAndLadders - Attempting to save score:", score);
    console.log("🔍 Username:", username);
    console.log("🔍 FID:", fid);
    console.log("🔍 PFP:", pfp);
    console.log("🔍 Contract address:", contractConfig.SnakeAndLadders.contractAddress);

    try {
      writeContract({
        address: contractConfig.SnakeAndLadders.contractAddress as `0x${string}`,
        abi: contractConfig.SnakeAndLadders.abi,
        functionName: 'setScore',
        args: [BigInt(score), username, BigInt(fid), pfp],
      })
      console.log("🔍 SnakeAndLadders - Write contract called successfully");
    } catch (err) {
      console.error("🔍 SnakeAndLadders - Error calling writeContract:", err);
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

export const useSnakeAndLaddersUpdateProfile = () => {
  const { data, writeContract, isPending, error, isSuccess } = useWriteContract()

  const updateProfile = (username: string, fid: number, pfp: string) => {
    console.log("🔍 SnakeAndLadders - Attempting to update profile");
    console.log("🔍 Username:", username);
    console.log("🔍 FID:", fid);
    console.log("🔍 PFP:", pfp);
    console.log("🔍 Contract address:", contractConfig.SnakeAndLadders.contractAddress);

    try {
      writeContract({
        address: contractConfig.SnakeAndLadders.contractAddress as `0x${string}`,
        abi: contractConfig.SnakeAndLadders.abi,
        functionName: 'updateProfile',
        args: [username, BigInt(fid), pfp],
      })
      console.log("🔍 SnakeAndLadders - Update profile contract called successfully");
    } catch (err) {
      console.error("🔍 SnakeAndLadders - Error calling updateProfile:", err);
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

export const useSnakeAndLaddersAddScore = () => {
  const { data, writeContract, isPending, error, isSuccess } = useWriteContract()

  const addScore = (score: number) => {
    console.log("🔍 SnakeAndLadders - Attempting to add score:", score);
    console.log("🔍 Contract address:", contractConfig.SnakeAndLadders.contractAddress);

    try {
      writeContract({
        address: contractConfig.SnakeAndLadders.contractAddress as `0x${string}`,
        abi: contractConfig.SnakeAndLadders.abi,
        functionName: 'addScore',
        args: [BigInt(score)],
      })
      console.log("🔍 SnakeAndLadders - Add score contract called successfully");
    } catch (err) {
      console.error("🔍 SnakeAndLadders - Error calling addScore:", err);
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
