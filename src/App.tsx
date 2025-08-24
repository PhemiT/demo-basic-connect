import './App.css';
import WormholeConnect, {
	AutomaticCCTPRoute,
	AutomaticTokenBridgeRoute,
	CCTPRoute,
	type config,
	TokenBridgeRoute,
	WormholeConnectTheme,
} from '@wormhole-foundation/wormhole-connect';

function App() {
	const config: config.WormholeConnectConfig = {
		// Define the network
		network: 'Testnet',

		// Define the chains
		chains: ['Ethereum', 'Avalanche', 'Polygon', 'Sui', 'Solana'],
		tokens: ['USDC'],
		routes: [CCTPRoute, AutomaticCCTPRoute, TokenBridgeRoute, AutomaticTokenBridgeRoute],

		// rpcs: {
		// 	Solana: 'https://mainnet.helius-rpc.com/?api-key=KEY'
		// },
		// UI configuration
		ui: {
			title: 'SUI Connect TS Demo',
		},
	};

	const theme: WormholeConnectTheme = {
		mode: 'dark',
		primary: '#78c4b6',
	};

	return <WormholeConnect config={config} theme={theme} />;
}

export default App;
