import { LightningElement, api, track } from 'lwc';

export default class ProgressTracker extends LightningElement {
	@api userProgress = {};
	@api allTopics = [];

	@track expandedTopics = new Set();

	toggleTopicExpand(event) {
		const topicId = event.currentTarget.dataset.topicId;
		if (this.expandedTopics.has(topicId)) {
			this.expandedTopics.delete(topicId);
		} else {
			this.expandedTopics.add(topicId);
		}
		this.expandedTopics = new Set(this.expandedTopics);
	}

	isTopicExpanded(topicId) {
		return this.expandedTopics.has(topicId);
	}

	getTopicProgress(topicId) {
		return this.userProgress[topicId] || { completed: false, progress: 0, completedDate: null };
	}

	getTotalProgress() {
		const completed = Object.values(this.userProgress).filter(p => p.completed).length;
		return Math.round((completed / this.allTopics.length) * 100);
	}

	getCompletedCount() {
		return Object.values(this.userProgress).filter(p => p.completed).length;
	}

	getProgressColor(progress) {
		if (progress === 100) return '#04844b';
		if (progress >= 75) return '#0070d2';
		if (progress >= 50) return '#ffb81d';
		if (progress >= 25) return '#ff9900';
		return '#ea001e';
	}

	get statsData() {
		return [
			{
				label: 'Total Topics',
				value: this.allTopics.length,
				icon: 'utility:checklist'
			},
			{
				label: 'Completed',
				value: this.getCompletedCount(),
				icon: 'utility:success'
			},
			{
				label: 'In Progress',
				value: this.allTopics.length - this.getCompletedCount(),
				icon: 'utility:hourglass'
			},
			{
				label: 'Overall Progress',
				value: this.getTotalProgress() + '%',
				icon: 'utility:chart'
			}
		];
	}

	formatDate(dateString) {
		if (!dateString) return 'Not started';
		const date = new Date(dateString);
		return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
	}
}
