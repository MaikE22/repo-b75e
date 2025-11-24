// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v4.4.1/contracts/token/ERC721/ERC721.sol";
import "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v4.4.1/contracts/access/Ownable.sol";
import "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v4.4.1/contracts/utils/Counters.sol";

contract FarcasterNFT is ERC721, Ownable {
    using Counters for Counters.Counter;
    Counters.Counter private _tokenIdCounter;

    uint256 public constant MAX_SUPPLY = 5001;

    enum Rarity { Base, Neon, Aura, Cosmic }

    mapping(uint256 => Rarity) public tokenRarity;

    constructor() ERC721("FarcasterNFT", "FNFT") {}

    function mint() public {
        require(_tokenIdCounter.current() < MAX_SUPPLY, "Max supply reached");

        _tokenIdCounter.increment();
        uint256 newItemId = _tokenIdCounter.current();
        _safeMint(msg.sender, newItemId);
        tokenRarity[newItemId] = _assignRarity();
    }

    function _assignRarity() private view returns (Rarity) {
        uint256 random = uint256(keccak256(abi.encodePacked(block.timestamp, msg.sender, _tokenIdCounter.current())));
        uint256 chance = random % 100;

        if (chance < 1) {
            return Rarity.Cosmic; // 1%
        } else if (chance < 5) {
            return Rarity.Aura; // 4%
        } else if (chance < 29) {
            return Rarity.Neon; // 24%
        } else {
            return Rarity.Base; // 71%
        }
    }

    function getRarity(uint256 tokenId) public view returns (Rarity) {
        require(_exists(tokenId), "Token does not exist");
        return tokenRarity[tokenId];
    }
}
