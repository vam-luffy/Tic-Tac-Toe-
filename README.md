# 🎮 Tic-Tac-Toe React Game

A modern, accessible, and well-architected Tic-Tac-Toe game built with React 19, featuring clean code practices, comprehensive testing, and excellent user experience.

## ✨ Features

- **Modern React**: Built with React 19 functional components and hooks
- **Accessibility First**: ARIA labels, keyboard navigation, and screen reader support
- **Performance Optimized**: Memoized components, optimized re-renders
- **Error Handling**: Comprehensive error boundaries
- **Type Safety**: PropTypes for runtime type checking
- **Testing**: Unit tests with Vitest and React Testing Library
- **Clean Architecture**: Separated concerns with custom hooks and utilities
- **Responsive Design**: Mobile-friendly interface
- **Animations**: Smooth CSS animations and transitions

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── ErrorBoundary.jsx
│   ├── gameBoard.jsx
│   ├── gameOver.jsx
│   ├── log.jsx
│   └── player.jsx
├── constants/           # Application constants
│   └── gameConstants.js
├── hooks/              # Custom React hooks
│   └── useGameState.js
├── utils/              # Utility functions
│   └── gameLogic.js
├── test/               # Test files
│   ├── setup.js
│   └── GameBoard.test.jsx
├── App.jsx             # Main application component
├── index.jsx           # Application entry point
└── index.css           # Global styles
```

## 🎯 Game Rules

1. Players take turns placing X and O on a 3x3 grid
2. First player to get 3 marks in a row (horizontal, vertical, or diagonal) wins
3. If all squares are filled without a winner, the game is a draw
4. Click "Play Again" to start a new game
5. Click "Edit" next to player names to customize them

## 🔧 Architecture Decisions

### **State Management**
- Uses custom hook `useGameState` for centralized game logic
- Derived state pattern to avoid state synchronization issues
- Minimal state with maximum derivation

### **Performance Optimizations**
- `React.memo` for component memoization
- `useMemo` for expensive calculations
- `useCallback` for stable function references
- Optimized re-rendering strategy

### **Code Quality**
- PropTypes for runtime type checking
- ESLint configuration for consistent code style
- Separated business logic from UI components
- Error boundaries for graceful error handling

### **Accessibility**
- ARIA labels for screen readers
- Keyboard navigation support
- Focus management
- Reduced motion support for users with vestibular disorders

## 🧪 Testing

The project includes comprehensive tests using Vitest and React Testing Library:

```bash
# Run tests
npm test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

### Test Coverage
- Component rendering and behavior
- User interactions (clicking squares)
- Game logic validation
- Accessibility features

## 🎨 Styling

- CSS Custom Properties for consistent theming
- Responsive design with CSS Grid and Flexbox
- Smooth animations and transitions
- Dark theme with golden accents
- Mobile-first approach

## 🔄 Game Flow

1. **Initialization**: Game starts with empty board, Player 1 (X) goes first
2. **Move Making**: Players click empty squares to place their symbol
3. **Win Detection**: After each move, check for winning combinations
4. **Game End**: Display winner or draw, offer rematch option
5. **Reset**: Clear board and start new game

## 🚀 Performance Considerations

- **Memoization**: Components are memoized to prevent unnecessary re-renders
- **Optimized Updates**: State updates are batched and optimized
- **Efficient Algorithms**: O(1) win detection using pre-computed combinations
- **Minimal DOM Manipulation**: React's virtual DOM handles updates efficiently

## 🔧 Development Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Create production build
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality
- `npm test` - Run test suite
- `npm run test:ui` - Run tests with interactive UI

## 🌟 Future Enhancements

- [ ] AI opponent with difficulty levels
- [ ] Online multiplayer support
- [ ] Game statistics and history
- [ ] Custom board sizes (4x4, 5x5)
- [ ] Themes and customization options
- [ ] Sound effects and haptic feedback
- [ ] Tournament mode
- [ ] Undo/Redo functionality

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- React team for the amazing framework
- Vite for lightning-fast development experience
- Testing Library team for excellent testing utilities
- CSS-Tricks for inspiration on modern CSS techniques

---

**Enjoy playing! 🎉**
