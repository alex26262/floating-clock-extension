# Contributing to Floating Digital Clock

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported
2. Open a new issue with:
   - A clear, descriptive title
   - Detailed description of the problem
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Your environment (Edge version, OS)

### Suggesting Enhancements

1. Use the GitHub issues to suggest new features
2. Provide a clear description of the feature
3. Explain why this enhancement would be useful
4. Include examples if applicable

### Code Contributions

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/your-feature-name`
3. **Make your changes**
4. **Test thoroughly** in Edge browser
5. **Commit with clear messages**: `git commit -m "Add meaningful description"`
6. **Push to your fork**: `git push origin feature/your-feature-name`
7. **Open a Pull Request** with a clear description of changes

## Development Setup

1. Clone the repository
2. Load the extension unpacked in Edge (see README.md)
3. Make changes to source files
4. Reload the extension in `edge://extensions` to test changes

## Code Style Guidelines

- Use descriptive variable and function names
- Add comments for complex logic
- Keep functions focused and modular
- Test across different websites to ensure compatibility

## Testing Checklist

Before submitting a PR, test:
- [ ] Clock displays correctly
- [ ] Time updates every second
- [ ] Corner detection works (move mouse to top-right)
- [ ] Clock moves to top-left when triggered
- [ ] Clock returns to top-right when mouse moves away
- [ ] Works on multiple websites (news, social media, email, etc.)
- [ ] No console errors

## Contact

For questions about the contribution process, feel free to open an issue.

Thank you for contributing! 🎉
