<footer id="footer">
	<div class="footerflex">
		<ul>
			<li>
				<a href="/admin">Admin</a>
			</li>
			<li>
				<a href="/directory">Directory</a>
			</li>
			<li>
				<a href="mailto:radmedit@llu.edu">Email IT team</a>
			</li>
		</ul>
	</div>
	<div class="footnotes">
		<span class="footnote">For internal use only</span>
		<span class="footnote">Not in jurisdiction of Loma Linda University Medical Center</span>
	</div>
</footer>

<style lang="scss">
	@import '../styles/_variables';
	#footer {
		width: 100%;
		display: grid;
		place-items: center;
		grid-column: span 2;
		background-color: #eee;

		background: conic-gradient(from 90deg at 11rem 0%, #f0f0f0, #f4f4f4 180deg);

		min-height: 1rem;
		font-size: 84%;
		padding-block: 0rem;
		& a {
			color: #999;
		}
	}
	.footerflex {
		// padding: 1rem 2rem 3rem;
		display: flex;
		column-gap: 30px;
		flex-flow: row wrap;
		justify-content: center;
		align-items: center;
		padding-top: 1rem;
		width: 100%;
		& > ul {
			width: clamp(50rem, 50%, 80rem);
			font-size: 1.05rem;
			// max-width: 200rem;
			display: flex;
			flex-flow: row wrap;
			justify-content: space-around;
			align-items: center;
			& > li {
				display: inline-block;
				& > a {
					color: $primary-shade;
				}
			}
		}
	}
	.footnotes {
		text-align: center;
		width: 100%;
		display: flex;
		justify-content: space-around;
		margin-top: 0rem;
		& * {
			color: #ccc;
		}
	}
</style>
