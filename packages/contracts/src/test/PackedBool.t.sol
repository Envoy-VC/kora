// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "../libraries/PackedBool.sol";

import {FHE, ebool, euint64, externalEbool} from "@fhevm/solidity/lib/FHE.sol";
import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";

contract PackedBoolTests is ZamaEthereumConfig {
    euint64 public packed;
    uint64 public length;
    bool[] public unpacked;

    event DecryptionRequested(euint64);

    struct EboolArray {
        externalEbool handle;
        bytes inputProof;
    }

    function packEbools(externalEbool[] memory externalArray, bytes memory inputProof) public returns (euint64) {
        ebool[] memory arr = new ebool[](externalArray.length);
        for (uint256 i; i < externalArray.length;) {
            arr[i] = FHE.fromExternal(externalArray[i], inputProof);
            unchecked {
                ++i;
            }
        }

        packed = PackedBool.packEboolArray(arr);
        FHE.allowThis(packed);
        FHE.allow(packed, msg.sender);
        length = uint64(externalArray.length);
        return packed;
    }

    function unpackEbools() public {
        FHE.makePubliclyDecryptable(packed);
        emit DecryptionRequested(packed);
    }

    function unpackCallback(uint256 requestId, bytes memory abiEncodedResult, bytes memory decryptionProof) public {
        bytes32[] memory cts = new bytes32[](1);
        cts[0] = FHE.toBytes32(packed);

        FHE.checkSignatures(cts, abiEncodedResult, decryptionProof);

        (uint64 _packed) = abi.decode(abiEncodedResult, (uint64));
        unpacked = PackedBool.unpackBools(_packed, length);
    }
}
