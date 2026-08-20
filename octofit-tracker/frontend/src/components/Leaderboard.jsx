import { useCollection } from '../api.js'
import CollectionView from './CollectionView.jsx'

function Leaderboard() {
  const state = useCollection('leaderboard')
  return <CollectionView title="Leaderboard" kicker="Friendly competition" description="Celebrate consistency and see who is setting the pace." state={state} emptyMessage="The leaderboard is waiting for its first score." columns={[{ key: 'rank', label: 'Rank' }, { key: 'user', label: 'Athlete' }, { key: 'team', label: 'Team' }, { key: 'points', label: 'Points' }]} />
}

export default Leaderboard
