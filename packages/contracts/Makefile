# Load environment variables (e.g., RPC urls, keys)
-include .env

TEST_ARGS=
DEPLOY_ARGS=
ACCOUNT_NAME=deployWallet

# Default target
.DEFAULT_GOAL := help
#######################
### Core Operations ###
#######################

# Compile Contracts
compile:
	@echo "🔨 Compiling contracts..."
	pnpm compile

# Run all tests (unit + fuzz + invariant)
test:
	@echo "🧪 Running all tests..."
	pnpm test

# Format & lint
fmt:
	@echo "🧹 Formatting code..."
	pnpm format

###################
### Diagnostics ###
###################

coverage:
	@echo "📊 Generating coverage report..."
	pnpm coverage

clean:
	@echo "🧼 Cleaning generated files..."
	pnpm clean

###################
### Help Section ###
###################
help:
	@echo "Usage:"
	@echo "  make compile           - Compile contracts"
	@echo "  make test              - Run full test suite"
	@echo "  make fmt               - Format code"
	@echo "  make coverage          - Generate coverage report"
	@echo "  make clean             - Clean build artifacts"

.PHONY: compile test fmt clean help coverage