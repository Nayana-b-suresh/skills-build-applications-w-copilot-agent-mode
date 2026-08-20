import { useCollection } from '../api.js'
import CollectionView from './CollectionView.jsx'

function Users() {
  const state = useCollection('users')
  return <CollectionView title="Users" kicker="People first" description="See the athletes who make your Octofit workspace come alive." state={state} emptyMessage="No users are available yet." columns={[{ key: 'username', label: 'Username' }, { key: 'email', label: 'Email' }, { key: 'team', label: 'Team' }, { key: 'createdAt', label: 'Joined' }]} />
}

export default Users
