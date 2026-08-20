import { useCollection } from '../api.js'
import CollectionView from './CollectionView.jsx'

function Teams() {
  const state = useCollection('teams')
  return <CollectionView title="Teams" kicker="Your crew" description="Keep groups connected, accountable, and moving in the same direction." state={state} emptyMessage="Create a team to start moving together." columns={[{ key: 'name', label: 'Team' }, { key: 'description', label: 'Description' }, { key: 'members', label: 'Members' }, { key: 'createdAt', label: 'Created' }]} />
}

export default Teams
