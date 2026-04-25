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
    bool public isVotingOpen;  // Admin controls this
    uint public votingStartTime;  // For display purposes
    uint public votingEndTime;    // For display purposes

    mapping(uint => Candidate) public candidates;
    mapping(address => bool) public hasVoted;

    event CandidateAdded(uint id, string name);
    event Voted(address voter, uint candidateId);
    event VotingStarted(uint startTime);
    event VotingEnded(uint endTime);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    modifier votingActive() {
        require(isVotingOpen, "Voting is not open");
        _;
    }

    constructor() {
        owner = msg.sender;
        isVotingOpen = false;  // Admin must manually start voting
    }

    function addCandidate(string memory _name) public onlyOwner {
        require(!isVotingOpen, "Cannot add candidates while voting is open");
        candidatesCount++;
        candidates[candidatesCount] = Candidate(
            candidatesCount,
            _name,
            0
        );
        emit CandidateAdded(candidatesCount, _name);
    }

    // Admin: Start voting
    function startVoting() public onlyOwner {
        require(!isVotingOpen, "Voting is already open");
        require(candidatesCount > 0, "Add candidates before starting");
        isVotingOpen = true;
        votingStartTime = block.timestamp;
        emit VotingStarted(votingStartTime);
    }

    // Admin: Stop voting
    function endVoting() public onlyOwner {
        require(isVotingOpen, "Voting is already closed");
        isVotingOpen = false;
        votingEndTime = block.timestamp;
        emit VotingEnded(votingEndTime);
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
        // Returns time elapsed since voting started (for info only)
        if (votingStartTime == 0) {
            return 0;
        }
        return block.timestamp - votingStartTime;
    }

    function isVotingActive() public view returns (bool) {
        return isVotingOpen;
    }
}