

# 🔗 Smart Contract Hooks Documentation

This project includes a comprehensive set of separated smart contract hooks for all four game contracts: **Chainjump**, **SnakeAndLadders**, **BaseCrush**, and **HandCricket**.

## 📁 Hook Structure

```
smartcontracthooks/
├── index.ts                     # Main export file
├── Chainjump/
│   ├── read.ts                 # Read hooks for Chainjump
│   └── write.ts                # Write hooks for Chainjump
├── SnakeAndLadders/
│   ├── read.ts                 # Read hooks for SnakeAndLadders
│   └── write.ts                # Write hooks for SnakeAndLadders
├── BaseCrush/
│   ├── read.ts                 # Read hooks for BaseCrush
│   └── write.ts                # Write hooks for BaseCrush
└── HandCricket/
    ├── read.ts                 # Read hooks for HandCricket
    └── write.ts                # Write hooks for HandCricket
```

## 🚀 Quick Start

### Import Hooks

```typescript
// Import from main export (recommended)
import {
  useChainjumpSetScore,
  useChainjumpLeaderboard,
  useSnakeAndLaddersGetMyScore,
  useBaseCrushGetTopScores,
  useHandCricketUpdateProfile
} from './smartcontracthooks'

// Or import from specific contract
import { useChainjumpSetScore } from './smartcontracthooks/Chainjump/write'
```

### Basic Usage

```typescript
import { useChainjumpSetScore, useChainjumpLeaderboard } from './smartcontracthooks'

export function MyGameComponent() {
  const { setScore, isPending, isSuccess, error } = useChainjumpSetScore()
  const { leaderboard, isLoading } = useChainjumpLeaderboard(10)

  const handleSetScore = () => {
    setScore(100, "username", 123, "profile_pic_url")
  }

  return (
    <div>
      <button onClick={handleSetScore} disabled={isPending}>
        Set Score
      </button>
      {/* Your component JSX */}
    </div>
  )
}
```

## 📋 API Reference

### 🔍 Read Hooks

All contracts provide the same read hook interface with contract-specific prefixes.

#### Core Read Hooks

```typescript
// Get all scores (descending order)
const { data: allScores, isLoading, error } = use[ContractName]GetAllScores()

// Get current user's profile
const { data: myProfile, isLoading } = use[ContractName]GetMyProfile()

// Get current user's score
const { data: myScore } = use[ContractName]GetMyScore()

// Get specific user's score
const { data: userScore } = use[ContractName]GetScore(userAddress)

// Get top scores with limit
const { data: topScores } = use[ContractName]GetTopScores(limit)

// Get total users count
const { data: totalUsers } = use[ContractName]GetTotalUsers()

// Get user's rank
const { data: userRank } = use[ContractName]GetUserRank(userAddress)

// Check if user has profile
const { data: hasProfile } = use[ContractName]HasProfile(userAddress)

// Get specific user's profile
const { data: userProfile } = use[ContractName]GetUserProfile(userAddress)

// Get user by Farcaster ID
const { data: userByFid } = use[ContractName]GetUserByFid(fid)
```

#### Utility Hooks

```typescript
// Pre-built leaderboard hook with rankings
const { leaderboard, isLoading, error, refetch } = use[ContractName]Leaderboard(limit)

// Pre-built current user game data hook
const {
  myScore,
  myRank,
  hasScore,
  isLoading,
  address,
  username,
  fid,
  pfp
} = use[ContractName]MyGameData()
```

### ✍️ Write Hooks

#### Set/Update Score

```typescript
const { setScore, isPending, isConfirming, isSuccess, error, hash } = use[ContractName]SetScore()

// Usage
setScore(score: number, username: string, fid: number, pfp: string)
```

#### Update Profile

```typescript
const { updateProfile, isPending, isConfirming, isSuccess, error, hash } = use[ContractName]UpdateProfile()

// Usage
updateProfile(username: string, fid: number, pfp: string)
```

#### Add Score

```typescript
const { addScore, isPending, isConfirming, isSuccess, error, hash } = use[ContractName]AddScore()

// Usage
addScore(score: number)
```

## 🎮 Contract-Specific Examples

### Chainjump Game

```typescript
import {
  useChainjumpSetScore,
  useChainjumpLeaderboard,
  useChainjumpMyGameData
} from './smartcontracthooks'

export function ChainjumpGame() {
  const { setScore, isPending } = useChainjumpSetScore()
  const { leaderboard } = useChainjumpLeaderboard(10)
  const { myScore, myRank, username } = useChainjumpMyGameData()

  const submitScore = (score: number) => {
    setScore(score, username || "Anonymous", 123, "profile.jpg")
  }

  return (
    <div>
      <h2>Chainjump Leaderboard</h2>
      <div>Your Score: {myScore} | Rank: {myRank}</div>
      {leaderboard.map((entry) => (
        <div key={entry.user}>
          {entry.username}: {entry.score} (Rank #{entry.rank})
        </div>
      ))}
    </div>
  )
}
```

### SnakeAndLadders Game

```typescript
import { useSnakeAndLaddersGetTopScores, useSnakeAndLaddersAddScore } from './smartcontracthooks'

export function SnakeGame() {
  const { data: topScores } = useSnakeAndLaddersGetTopScores(5)
  const { addScore, isPending } = useSnakeAndLaddersAddScore()

  return (
    <div>
      <h2>Snake Game Top Scores</h2>
      <button onClick={() => addScore(150)} disabled={isPending}>
        Add Score
      </button>
      {topScores?.map((entry, index) => (
        <div key={entry.user}>
          #{index + 1}: {entry.username} - {entry.score}
        </div>
      ))}
    </div>
  )
}
```

### BaseCrush Game

```typescript
import {
  useBaseCrushGetMyProfile,
  useBaseCrushUpdateProfile,
  useBaseCrushGetAllScores
} from './smartcontracthooks'

export function BaseCrushProfile() {
  const { data: profile } = useBaseCrushGetMyProfile()
  const { updateProfile, isPending } = useBaseCrushUpdateProfile()
  const { data: allScores } = useBaseCrushGetAllScores()

  const updateUserProfile = () => {
    updateProfile("NewUsername", 456, "new-profile.jpg")
  }

  return (
    <div>
      <h2>My BaseCrush Profile</h2>
      <div>Username: {profile?.username}</div>
      <div>Score: {profile?.score}</div>
      <button onClick={updateUserProfile} disabled={isPending}>
        Update Profile
      </button>
    </div>
  )
}
```

### HandCricket Game

```typescript
import {
  useHandCricketGetScore,
  useHandCricketGetUserRank,
  useHandCricketSetScore
} from './smartcontracthooks'

export function HandCricketStats({ userAddress }: { userAddress: string }) {
  const { data: userScore } = useHandCricketGetScore(userAddress)
  const { data: userRank } = useHandCricketGetUserRank(userAddress)
  const { setScore, isSuccess } = useHandCricketSetScore()

  const updateScore = () => {
    setScore(200, "PlayerName", 789, "avatar.jpg")
  }

  return (
    <div>
      <h2>HandCricket Stats</h2>
      <div>User Score: {userScore}</div>
      <div>User Rank: {userRank}</div>
      <button onClick={updateScore} disabled={isSuccess}>
        Update Score
      </button>
    </div>
  )
}
```

## 🔧 Advanced Usage

### Error Handling

```typescript
import { useChainjumpSetScore } from './smartcontracthooks'

export function GameWithErrorHandling() {
  const { setScore, isPending, error, isSuccess } = useChainjumpSetScore()

  const handleSubmitScore = async (score: number) => {
    try {
      setScore(score, "username", 123, "pfp.jpg")
    } catch (err) {
      console.error("Failed to set score:", err)
    }
  }

  if (error) {
    return <div>Error: {error.message}</div>
  }

  return (
    <div>
      <button onClick={() => handleSubmitScore(100)} disabled={isPending}>
        {isPending ? 'Submitting...' : 'Submit Score'}
      </button>
      {isSuccess && <div>Score submitted successfully!</div>}
    </div>
  )
}
```

### Loading States

```typescript
import { useChainjumpLeaderboard } from './smartcontracthooks'

export function LeaderboardWithLoading() {
  const { leaderboard, isLoading, error, refetch } = useChainjumpLeaderboard(10)

  if (isLoading) {
    return <div>Loading leaderboard...</div>
  }

  if (error) {
    return (
      <div>
        Error loading leaderboard: {error.message}
        <button onClick={refetch}>Retry</button>
      </div>
    )
  }

  return (
    <div>
      <h2>Leaderboard</h2>
      <button onClick={refetch}>Refresh</button>
      {leaderboard.map((entry) => (
        <div key={entry.user}>
          #{entry.rank}: {entry.username} - {entry.score}
        </div>
      ))}
    </div>
  )
}
```

### Real-time Updates

```typescript
import { useChainjumpGetTopScores } from './smartcontracthooks'
import { useEffect } from 'react'

export function RealTimeLeaderboard() {
  const { data: topScores, refetch } = useChainjumpGetTopScores(10)

  useEffect(() => {
    // Refresh every 30 seconds
    const interval = setInterval(refetch, 30000)
    return () => clearInterval(interval)
  }, [refetch])

  return (
    <div>
      <h2>Real-time Leaderboard</h2>
      {topScores?.map((entry, index) => (
        <div key={entry.user}>
          #{index + 1}: {entry.username} - {entry.score}
        </div>
      ))}
    </div>
  )
}
```

## 📝 Type Definitions

```typescript
export interface UserScore {
  user: string        // User address
  score: bigint       // User's score
  username?: string   // Farcaster username
  fid?: bigint        // Farcaster ID
  pfp?: string        // Profile picture URL
}

export interface UserProfile extends UserScore {}

export interface LeaderboardEntry {
  user: string        // User address
  score: number       // User's score (converted to number)
  rank?: number       // User's rank
  username?: string   // Farcaster username
  fid?: number        // Farcaster ID (converted to number)
  pfp?: string        // Profile picture URL
}
```

## ⚙️ Configuration

### Environment Variables

Ensure your `.env.local` file includes:

```bash
NEXT_PUBLIC_URL=your-app-url
NEXT_PUBLIC_CHAIN_ID=84532
```

### Contract Addresses

The hooks automatically use the contract addresses defined in `lib/contract.ts`:

- **Chainjump**: `0x57828af0fa5dd0b4a06f48a3426c7b67314f05b1`
- **SnakeAndLadders**: `0x2a530ec3a658275ef569c9e69cc3565258239bc5`
- **BaseCrush**: `0x3553895df785df520e2a1ea2a7b24aeae8c7136f`
- **HandCricket**: `0x2565c6b09fa819361661a3caff9ce5fc2792a608`

## 🛠️ Development Tips

### Debugging

```typescript
// Enable detailed logging
const { setScore } = useChainjumpSetScore()

const debugSetScore = (score: number, username: string, fid: number, pfp: string) => {
  console.log("🔍 Setting score:", { score, username, fid, pfp })
  setScore(score, username, fid, pfp)
}
```

### Performance Optimization

```typescript
// Use React.memo for leaderboard components
const LeaderboardEntry = React.memo(({ entry }: { entry: LeaderboardEntry }) => (
  <div>{entry.username}: {entry.score}</div>
))

// Use useCallback for event handlers
const handleScoreSubmit = useCallback(() => {
  setScore(score, username, fid, pfp)
}, [setScore, score, username, fid, pfp])
```

### Testing

```typescript
// Test hook in component
import { renderHook, waitFor } from '@testing-library/react'
import { useChainjumpGetMyScore } from './smartcontracthooks'

test('should fetch user score', async () => {
  const { result } = renderHook(() => useChainjumpGetMyScore())

  await waitFor(() => {
    expect(result.current.data).toBeDefined()
  })
})
```

## 🚨 Common Issues & Solutions

### 1. Hook not updating
```typescript
// Force refetch
const { refetch } = useChainjumpLeaderboard()
<button onClick={refetch}>Refresh</button>
```

### 2. Transaction not confirming
```typescript
// Wait for confirmation
const { isSuccess, hash } = useChainjumpSetScore()
if (isSuccess) {
  console.log("Transaction confirmed:", hash)
}
```

### 3. Wallet not connected
```typescript
// Check wallet connection first
import { useAccount } from 'wagmi'

const { isConnected } = useAccount()
if (!isConnected) {
  return <div>Please connect your wallet</div>
}
```

## 📊 Hook Status Reference

| Status | Description |
|--------|-------------|
| `isLoading` | Data is being fetched |
| `isPending` | Transaction is being prepared |
| `isConfirming` | Transaction is being confirmed |
| `isSuccess` | Operation completed successfully |
| `error` | Operation failed |

## 🔗 Related Documentation

- [Wagmi Documentation](https://wagmi.sh/)
- [Farcaster Mini Apps](https://miniapps.farcaster.xyz/)
- [Base Sepolia Network](https://docs.base.org/network-information)

---

## Conclusion

In this guide, you explored Farcaster Mini Apps — the simplest way to create engaging, high-retention, and easily monetizable applications on Base Sepolia testnet!

You also discovered the key capabilities of Mini Apps and how you can use this Base Sepolia Farcaster MiniApp Template to build your own decentralized applications with seamless wallet integration.

The smart contract hooks provide a complete interface to all four game contracts, making it easy to build sophisticated gaming applications with leaderboards, user profiles, and score management.

For more details, check out the official Mini App documentation [here](https://miniapps.farcaster.xyz/) and Base documentation [here](https://docs.base.org/).
