// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract Voting {
    struct Candidate {
        uint id;
        string name;
        uint voteCount;
    }

    address public owner;
    uint public candidatesCount;
    uint public endTime;

    mapping(uint => Candidate) public candidates;
    mapping(address => bool) public hasVoted;

    event CandidateAdded(uint id, string name);
    event Voted(address voter, uint candidateId);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    modifier votingActive() {
        require(block.timestamp < endTime, "Voting ended");
        _;
    }

    constructor(uint _duration) {
        owner = msg.sender;
        endTime = block.timestamp + _duration;
    }

    function addCandidate(string memory _name) public onlyOwner {
        candidatesCount++;
        candidates[candidatesCount] = Candidate(
            candidatesCount,
            _name,
            0
        );
        emit CandidateAdded(candidatesCount, _name);
    }

    function vote(uint _candidateId) public votingActive {
        require(!hasVoted[msg.sender], "You have already voted");
        require(_candidateId > 0 && _candidateId <= candidatesCount, "Invalid candidate");

        hasVoted[msg.sender] = true;
        candidates[_candidateId].voteCount++;
        emit Voted(msg.sender, _candidateId);
    }

    function getCandidates() public view returns (Candidate[] memory) {
        Candidate[] memory allCandidates = new Candidate[](candidatesCount);

        for (uint i = 1; i <= candidatesCount; i++) {
            allCandidates[i - 1] = candidates[i];
        }

        return allCandidates;
    }

    function getWinner() public view returns (string memory winnerName, uint winnerVoteCount) {
        require(candidatesCount > 0, "No candidates");
        
        uint winningId = 1;
        uint maxVotes = candidates[1].voteCount;
        
        for (uint i = 2; i <= candidatesCount; i++) {
            if (candidates[i].voteCount > maxVotes) {
                maxVotes = candidates[i].voteCount;
                winningId = i;
            }
        }
        
        return (candidates[winningId].name, maxVotes);
    }

    function getTimeRemaining() public view returns (uint) {
        if (block.timestamp >= endTime) {
            return 0;
        }
        return endTime - block.timestamp;
    }

    function isVotingActive() public view returns (bool) {
        return block.timestamp < endTime;
    }
}